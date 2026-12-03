import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import warehouseDashboard from "../assets/api.png";

const projects = [
    {
        id: "coconexus",
        number: "01",
        title: "Coconexus",
        subtitle: "Web Knowledge Management System (KMS) UMKM",
        image: warehouseDashboard,
        imageAlt: "Temporary Auto DN dashboard image",
        summary: "A knowledge management system for documenting and sharing sustainable coconut waste processing workflows.",
        description: "Coconexus is a specialized Knowledge Management System (KMS) designed to help coconut waste Micro, Small, and Medium Enterprises (MSMEs) document, structure, and share sustainable processing workflows. Built with a responsive Vue.js frontend and a RESTful Express.js backend backed by MySQL.",
        details: [
            "Organizes processing knowledge into structured, shareable workflows.",
            "Provides a responsive interface for small and medium enterprises.",
        ],
        technologies: ["Vue JS", "Express JS", "My SQL", "REST API", "Newman"],
        githubUrl: "https://github.com/bladecs/coconexus",
    },
    {
        id: "auto-dn-dashboard",
        number: "02",
        title: "Auto DN",
        subtitle: "Warehouse Monitoring System",
        image: warehouseDashboard,
        imageAlt: "Auto DN logistics dashboard showing shipment and manifest information",
        summary: "An internal system for monitoring warehouse loading statuses and Delivery Note progress in real time.",
        description: "An internal enterprise web monitoring system designed to track warehouse loading statuses and Delivery Note (DN) progress in real time. The application automatically fetches and synchronizes operational data via the company's ERP API and is deployed and maintained on an Ubuntu Linux server to ensure reliable daily operations.",
        details: [
            "Displays manifest totals, shipment status, and daily operational progress.",
            "Synchronizes schedule data through the company's ERP API.",
            "Deployed and maintained on an Ubuntu Linux server.",
        ],
        technologies: ["PHP", "Laravel", "My SQL", "REST API", "Newman"],
        githubUrl: "https://github.com/bladecs/auto_dn",
    },
    {
        id: "polebot",
        number: "03",
        title: "Polebot",
        subtitle: "Web Interface for PoleBot AMR",
        image: warehouseDashboard,
        imageAlt: "Temporary Auto DN dashboard image",
        summary: "A browser-based dashboard for monitoring robot telemetry, maps, missions, and navigation goals.",
        description: "An interactive web interface developed using Vue.js with a Python backend and ROS 2 integration via rosbridge_suite and WebSockets. The dashboard enables operators to monitor live robot telemetry, navigation maps (costmaps), and mission states, and dispatch navigation goals to the PoleBot AMR unit directly through a web browser.",
        details: [
            "Streams live robot telemetry and navigation map data.",
            "Shows mission state and supports dispatching navigation goals.",
        ],
        technologies: ["Vue JS", "Express JS", "My SQL", "Python", "ROS2"],
        githubUrl: "https://github.com/bladecs/polebot",
    },
    {
        id: "kanaya-kost",
        number: "04",
        title: "Kanaya Kost",
        subtitle: "Boarding House Management Platform",
        image: warehouseDashboard,
        imageAlt: "Temporary Auto DN dashboard image",
        summary: "A boarding house platform for room listings, tenant payments, and property administration.",
        description: "Kanaya Kost is a web-based boarding house management platform built with Laravel. It helps prospective tenants browse rooms, compare prices and facilities, and view room details. Tenants can manage profiles, submit payment proofs, and communicate with the administrator, while staff can manage room availability, tenant records, payments, and messages through an admin dashboard.",
        details: [
            "Lets prospective tenants browse rooms, prices, and facilities.",
            "Provides tenant profiles, payment proof submissions, and messaging.",
            "Includes an admin dashboard for room and tenant management.",
        ],
        technologies: ["PHP", "Laravel", "My SQL", "Alpine JS", "Tailwind"],
        githubUrl: "https://github.com/bladecs/kanaya-kos",
    },
];

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const reduceMotion = useReducedMotion();
    const closeButtonRef = useRef(null);
    const openerRef = useRef(null);

    useEffect(() => {
        if (!selectedProject) return undefined;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") setSelectedProject(null);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
            openerRef.current?.focus();
        };
    }, [selectedProject]);

    return (
        <section id="projects" className="projects-section" aria-labelledby="projects-title">
            <div className="projects-container">
                <h2 id="projects-title" className="projects-title">
                    My <span>Projects</span>
                </h2>
                <p className="projects-intro">Selected work and things I have built.</p>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.button
                            key={project.id}
                            type="button"
                            className="project-card"
                            aria-haspopup="dialog"
                            onClick={(event) => {
                                openerRef.current = event.currentTarget;
                                setSelectedProject(project);
                            }}
                            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
                            whileHover={reduceMotion ? undefined : { y: -5 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                        >
                            <span className="project-card-topline">
                                <span className="project-card-number">{project.number}</span>
                                <span className="project-card-arrow" aria-hidden="true">
                                    <ArrowUpRight size={18} />
                                </span>
                            </span>
                            <span className="project-card-copy">
                                <span className="project-card-title">{project.title}</span>
                                <span className="project-card-summary">{project.summary}</span>
                            </span>
                            <img className="project-card-image" src={project.image} alt="" loading="lazy" />
                        </motion.button>
                    ))}
                </div>

                <AnimatePresence>
                    {selectedProject && (
                        <motion.div
                            className="project-modal-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.2 }}
                            onMouseDown={(event) => {
                                if (event.target === event.currentTarget) setSelectedProject(null);
                            }}
                        >
                            <motion.section
                                className="project-modal"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="project-modal-title"
                                initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
                                transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                            >
                                <button
                                    ref={closeButtonRef}
                                    type="button"
                                    className="project-back-button"
                                    aria-label="Tutup detail project"
                                    onClick={() => setSelectedProject(null)}
                                >
                                    <X size={20} aria-hidden="true" />
                                </button>
                                <div className="project-expanded-content">
                                    <div className="project-showcase">
                                        <div className="project-showcase-heading">
                                            <div>
                                                <p className="project-showcase-label">Project {selectedProject.number}</p>
                                                <h3 id="project-modal-title">{selectedProject.title}</h3>
                                                <p>{selectedProject.subtitle}</p>
                                            </div>
                                        </div>
                                        <img className="project-expanded-image" src={selectedProject.image} alt={selectedProject.imageAlt} />
                                        <div className="project-gallery" aria-label={`${selectedProject.title} additional views`}>
                                            <div className="project-gallery-item project-gallery-item--overview">
                                                <img src={selectedProject.image} alt={`${selectedProject.title} dashboard detail, upper view`} />
                                            </div>
                                            <div className="project-gallery-item project-gallery-item--data">
                                                <img src={selectedProject.image} alt={`${selectedProject.title} dashboard detail, data view`} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="project-expanded-info">
                                        <h4>Description</h4>
                                        <p>{selectedProject.description}</p>
                                        <ul className="project-details">
                                            {selectedProject.details.map((detail) => <li key={detail}>{detail}</li>)}
                                        </ul>
                                        <div className="project-info-divider" />
                                        <h4>Tech Stack</h4>
                                        <ul className="project-tags" aria-label="Project categories">
                                            {selectedProject.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                                        </ul>
                                        <div className="project-info-divider" />
                                        <a className="project-github-button" href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                                            <svg className="project-github-icon" viewBox="0 0 19 19" aria-hidden="true">
                                                <use href="/icons.svg#github-icon" />
                                            </svg>
                                            <span>View source on GitHub</span>
                                            <ArrowUpRight size={16} aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>
                            </motion.section>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}

export default Projects;
