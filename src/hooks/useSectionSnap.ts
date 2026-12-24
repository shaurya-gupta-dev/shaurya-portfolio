import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Deterministic whole-section scroll transitions across:
 * Selected Work End <-> About & Capabilities <-> Prototypes & R&D
 *
 * Isolates wheel/trackpad momentum tails so one scroll stops squarely
 * on the target section and only advances on a subsequent deliberate scroll.
 */
export function useSectionSnap() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let isAnimating = false;
    let rafId = 0;
    let arrivedAt = 0;
    let lastSnapDir = 0; // 1 = down, -1 = up
    let lastWheelAt = 0;
    let prevWheelAbs = 0;
    let gestureLocked = false;
    let gestureUnlockTimer = 0;

    let touchStartY: number | null = null;
    let touchStartScrollY = 0;

    const getAnchors = () => {
      const projectsEl = document.getElementById("projects");
      const aboutEl = document.getElementById("about");
      const labEl = document.getElementById("lab");
      if (!projectsEl || !aboutEl || !labEl) return null;

      const y = window.scrollY;
      const projectsTop = projectsEl.getBoundingClientRect().top + y;
      const projectsEndY = Math.max(
        projectsTop,
        projectsTop + projectsEl.offsetHeight - window.innerHeight
      );
      const aboutTop = aboutEl.getBoundingClientRect().top + y;
      const labTop = labEl.getBoundingClientRect().top + y;

      if (aboutTop - projectsEndY < 80 || labTop - aboutTop < 80) {
        return null;
      }

      return { projectsTop, projectsEndY, aboutTop, labTop };
    };

    const scheduleGestureUnlock = () => {
      window.clearTimeout(gestureUnlockTimer);
      gestureUnlockTimer = window.setTimeout(() => {
        gestureLocked = false;
      }, 240);
    };

    const snapScrollTo = (targetY: number, dir: 1 | -1) => {
      window.cancelAnimationFrame(rafId);
      const startY = window.scrollY;
      const distance = targetY - startY;

      isAnimating = true;
      gestureLocked = true;
      lastSnapDir = dir;
      arrivedAt = 0;

      if (Math.abs(distance) < 2 || prefersReducedMotion) {
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        isAnimating = false;
        arrivedAt = performance.now();
        scheduleGestureUnlock();
        return;
      }

      const duration = 680;
      const startTime = performance.now();

      const easeInOutQuint = (t: number) =>
        t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        const eased = easeInOutQuint(t);
        window.scrollTo({
          top: startY + distance * eased,
          behavior: "instant" as ScrollBehavior,
        });

        if (t < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isAnimating = false;
          arrivedAt = performance.now();
          scheduleGestureUnlock();
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 0.5) return;

      const now = performance.now();
      const normalizedDelta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;
      const absDelta = Math.abs(normalizedDelta);
      const dir: 1 | -1 = normalizedDelta > 0 ? 1 : -1;

      if (isAnimating) {
        e.preventDefault();
        lastWheelAt = now;
        prevWheelAbs = absDelta;
        return;
      }

      if (gestureLocked) {
        const gapSinceLastWheel = now - lastWheelAt;
        const elapsedSinceArrival = now - arrivedAt;
        const isOppositeDir = dir !== lastSnapDir && elapsedSinceArrival >= 120;
        const isFreshPause = gapSinceLastWheel >= 240;
        const isStrongNewFlick =
          elapsedSinceArrival >= 260 && absDelta > prevWheelAbs * 2.5 + 15;

        if (!isOppositeDir && !isFreshPause && !isStrongNewFlick) {
          e.preventDefault();
          lastWheelAt = now;
          prevWheelAbs = absDelta;
          scheduleGestureUnlock();
          return;
        }
        gestureLocked = false;
      }

      lastWheelAt = now;
      prevWheelAbs = absDelta;

      const bounds = getAnchors();
      if (!bounds) return;

      const { projectsTop, projectsEndY, aboutTop, labTop } = bounds;
      const y = window.scrollY;

      if (dir > 0) {
        // 1. Selected Work End -> About & Capabilities
        const atWorkEnd = y >= projectsEndY - 14 && y < aboutTop - 6;
        const crossingWorkEnd =
          y >= projectsTop &&
          y < projectsEndY - 14 &&
          y + normalizedDelta >= projectsEndY + 1;

        if (atWorkEnd || crossingWorkEnd) {
          e.preventDefault();
          snapScrollTo(aboutTop, 1);
          return;
        }

        // 2. About & Capabilities -> Prototypes & R&D
        const atAboutView = y >= aboutTop - 16 && y < labTop - 6;
        if (atAboutView) {
          e.preventDefault();
          snapScrollTo(labTop, 1);
          return;
        }
      } else {
        // 1. Coming up from below #lab -> land squarely on Prototypes & R&D
        if (y > labTop + 80 && y + normalizedDelta < labTop) {
          e.preventDefault();
          snapScrollTo(labTop, -1);
          return;
        }

        // 2. Prototypes & R&D -> About & Capabilities
        const atLabView = y > aboutTop + 6 && y <= labTop + 80;
        if (atLabView) {
          e.preventDefault();
          snapScrollTo(aboutTop, -1);
          return;
        }

        // 3. About & Capabilities -> Selected Work End
        const atAboutView = y > projectsEndY + 6 && y <= aboutTop + 80;
        if (atAboutView) {
          e.preventDefault();
          snapScrollTo(projectsEndY, -1);
          return;
        }
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchStartScrollY = window.scrollY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartY === null || e.changedTouches.length === 0) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY; // positive = scrolling down
      touchStartY = null;

      if (isAnimating || gestureLocked) return;
      const bounds = getAnchors();
      if (!bounds) return;

      const { projectsEndY, aboutTop, labTop } = bounds;
      const y = window.scrollY;

      if (deltaY > 18) {
        if (
          (y > projectsEndY + 8 && y < aboutTop - 8) ||
          (touchStartScrollY >= projectsEndY - 24 &&
            y >= projectsEndY - 4 &&
            y < aboutTop - 6)
        ) {
          snapScrollTo(aboutTop, 1);
        } else if (
          (y > aboutTop + 8 && y < labTop - 8) ||
          (touchStartScrollY >= aboutTop - 24 &&
            touchStartScrollY <= aboutTop + 80 &&
            y >= aboutTop - 4 &&
            y < labTop - 6)
        ) {
          snapScrollTo(labTop, 1);
        }
      } else if (deltaY < -18) {
        if (
          (y > aboutTop + 8 && y < labTop - 8) ||
          (touchStartScrollY <= labTop + 80 &&
            y <= labTop + 72 &&
            y > aboutTop + 6)
        ) {
          snapScrollTo(aboutTop, -1);
        } else if (
          (y > projectsEndY + 8 && y < aboutTop - 8) ||
          (touchStartScrollY <= aboutTop + 80 &&
            y <= aboutTop + 72 &&
            y > projectsEndY + 6)
        ) {
          snapScrollTo(projectsEndY, -1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(gestureUnlockTimer);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [prefersReducedMotion]);
}
