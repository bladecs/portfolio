import { motion, useReducedMotion } from "motion/react";

const skills = [
    { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
    { name: "TAILWIND CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
    { name: "JAVASCRIPT", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
    { name: "PHP", icon: "https://cdn.simpleicons.org/php/777BB4" },
    { name: "VUE JS", icon: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
    { name: "LARAVEL", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
    { name: "GITHUB", icon: "https://cdn.simpleicons.org/github/FFFFFF" },
    { name: "MYSQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
];

function Skills() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="skills" className="skills-section" aria-labelledby="skills-title">
            <div className="skills-panel">
                <h2 id="skills-title" className="skills-title">
                    My <span className="text-[var(--secondary)]">Skills</span>
                </h2>
                <div className="skills-title-underline" aria-hidden="true" />

                <ul className="skills-grid">
                    {skills.map((skill, index) => (
                        <motion.li
                            className="skill-card"
                            key={skill.name}
                            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.45,
                                ease: "easeOut",
                                delay: reduceMotion ? 0 : (index % 4) * 0.07,
                            }}
                        >
                            <img
                                src={skill.icon}
                                alt=""
                                className={`skill-icon ${skill.name === "GITHUB" ? "skill-icon--github" : ""}`}
                                loading="lazy"
                            />
                            <span className="font-bold">{skill.name}</span>
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Skills;
