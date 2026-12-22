import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = {
  languages: ["C", "C++", "Python", "JavaScript", "HTML", "CSS"],
  tools: ["Git", "VS Code", "Linux Terminal", "React", "Node.js"],
  other: ["Copywriting", "Technical Writing", "Problem Solving"],
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding bg-card/30" ref={ref}>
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
              02 — Skills
            </span>
          </motion.div>

          {/* Right - Content */}
          <div className="lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold mb-12"
            >
              What I work with
            </motion.h2>

            <div className="space-y-12">
              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="text-sm mono text-muted-foreground uppercase tracking-wider mb-4">
                  Languages
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.languages.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                      whileHover={{ y: -2, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                      className="px-4 py-2 border border-border rounded-sm text-sm font-medium transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Tools */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h3 className="text-sm mono text-muted-foreground uppercase tracking-wider mb-4">
                  Tools & Frameworks
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.tools.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                      whileHover={{ y: -2, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                      className="px-4 py-2 border border-border rounded-sm text-sm font-medium transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Other */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="text-sm mono text-muted-foreground uppercase tracking-wider mb-4">
                  Beyond Code
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.other.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                      whileHover={{ y: -2, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                      className="px-4 py-2 border border-border rounded-sm text-sm font-medium transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Learning note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-12 text-sm text-muted-foreground border-l-2 border-primary/50 pl-4"
            >
              Currently leveling up: C++ (competitive programming), React patterns, 
              and system design fundamentals.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
