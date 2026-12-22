import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left - Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <span className="mono text-xs text-primary tracking-widest uppercase">
              01 — About
            </span>
          </motion.div>

          {/* Right - Content */}
          <div className="lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight"
            >
              Not just another CS student with a portfolio.
            </motion.h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                I'm the kind of person who builds a CLI tool at 2am because the existing 
                ones annoy me. First-year CSE, but I've been coding since before I knew 
                it was supposed to be hard.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Beyond code, I write. Not just documentation—actual thoughts about tech, 
                learning, and whatever else occupies my brain. I believe in{" "}
                <span className="text-foreground">building in public</span> and learning 
                by doing stupid things first.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Right now: deep in C++, getting comfortable with pointers, and trying to 
                understand why memory management matters. Spoiler: it does.
              </motion.p>
            </div>

            {/* Quick facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-12 grid sm:grid-cols-3 gap-8 pt-8 border-t border-border"
            >
              {[
                { label: "Current focus", value: "C++ & Linux" },
                { label: "Side interest", value: "Web Development" },
                { label: "Learning style", value: "Break things first" },
              ].map((fact) => (
                <div key={fact.label}>
                  <span className="block text-xs mono text-muted-foreground uppercase tracking-wider mb-2">
                    {fact.label}
                  </span>
                  <span className="text-foreground font-medium">{fact.value}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
