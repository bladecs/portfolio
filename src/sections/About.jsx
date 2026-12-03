import background from "../assets/background.jpg";
import me from "../assets/me_2.jpeg";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import API from "../assets/api.png";
import PKE from "../assets/pwe.jpg";

const experiences = [
    {
        company: "CV. Power Karya Elektrindo",
        details: [
            "Assembled and manufactured industrial electrical panels, including Main Distribution Panels (MDP), Low Voltage Main Distribution Panels (LVMDP), and Automatic Transfer Switches (ATS).",
            "Read and interpreted electrical schematic drawings to ensure component installation met technical specifications.",
            "Conducted testing and troubleshooting to verify system functionality and compliance with electrical safety standards.",
            "Collaborated with the team to resolve technical issues and improve assembly efficiency.",
        ],
        image: PKE,
    },
    {
        company: "PT. Autoplastik Indonesia",
        details: [
            "Developed and maintained internal company systems for warehouse operations and HR system optimization.",
            "Built a full-stack warehouse application for tracking loading progress, managing dashboards, and importing SOD data; designed the database schema and integrated ERP APIs for arrival and departure schedules.",
            "Tested and debugged systems on client Ubuntu servers to support production stability.",
            "Migrated hardcoded data to a database to improve maintainability and scalability.",
        ],
        image: API,
    },
];

function ExperienceOverview({ experience }) {
    return (
        <div className="experience-overview">
            <h2 className="experience-company">{experience.company}</h2>
            {experience.image && (
                <img className="experience-image" src={experience.image} alt={experience.imageAlt ?? ""} />
            )}
        </div>
    );
}

function ExperienceDetails({ details }) {
    return (
        <ul className="experience-details">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
    );
}

function About() {
    const [activeExperience, setActiveExperience] = useState(0);
    const reduceMotion = useReducedMotion();

    return (
        <>
            <section id="about" className="about-section z-99 rounded-[2rem] px-6 py-10 sm:px-8 sm:py-12 lg:rounded-[4rem] lg:p-15" style={{ backgroundImage: `url(${background})`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
                <div className="lyr-0 flex flex-col justify-center items-center gap-8 lg:flex-row lg:gap-15">
                    <motion.img
                        src={me}
                        alt="Profile"
                        className="w-full max-w-80 rounded-xl object-cover border-2 border-white lg:w-80"
                        initial={reduceMotion ? false : { opacity: 0, x: -48 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
                    />
                    <motion.div
                        className="text flex w-full flex-col gap-5 lg:flex-1"
                        initial={reduceMotion ? false : { opacity: 0, x: 48 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut", delay: reduceMotion ? 0 : 0.12 }}
                    >
                        <h1 className="text-white font-bold text-4xl sm:text-5xl">About <span className="text-[var(--secondary)]">Me</span></h1>
                        <p className="text-white font-bold text-justify text-base sm:text-xl">
                            A Bachelor of Applied Science (D4) graduate in Industrial Informatics Engineering Technology from Politeknik Manufaktur Bandung with hands-on experience as a Full-Stack Developer, Mobile Developer, and QA Tester. Skilled in building web and mobile applications using Laravel, Vue.js, Node.js, and Flutter, alongside MySQL/MongoDB database management and automated testing (Pytest, Selenium). Currently working as an Educational Laboratory Technician (PLP) and software developer with a strong focus on efficient and scalable digital solutions.
                        </p>
                    </motion.div>
                </div>
            </section>
            <div className="work-section">
                <h1 className="work-title">My <span>Work Experience</span></h1>
                <div className="experience-timeline" aria-label="Work experience timeline">
                    {experiences.map((experience, index) => (
                        <motion.article
                            className="experience-row"
                            key={experience.company}
                            initial={reduceMotion ? false : { opacity: 0, y: 42 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.18 }}
                            transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut", delay: reduceMotion ? 0 : index * 0.12 }}
                            onViewportEnter={() => setActiveExperience(index)}
                        >
                            <div className="experience-content experience-content--left">
                                {index % 2 === 0
                                    ? <ExperienceDetails details={experience.details} />
                                    : <ExperienceOverview experience={experience} />}
                            </div>

                            <div className="experience-marker">
                                <button
                                    type="button"
                                    className={`experience-node ${activeExperience === index ? "is-active" : ""}`}
                                    aria-label={`Pilih pengalaman ${experience.company}`}
                                    aria-pressed={activeExperience === index}
                                    onClick={() => setActiveExperience(index)}
                                >
                                    {activeExperience === index
                                        ? <motion.span layoutId="active-experience-dot" className="experience-node__dot experience-node__dot--active" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                                        : <span className="experience-node__dot" />}
                                </button>
                            </div>

                            <div className="experience-content experience-content--right">
                                {index % 2 === 0
                                    ? <ExperienceOverview experience={experience} />
                                    : <ExperienceDetails details={experience.details} />}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </>
    )
}

export default About
