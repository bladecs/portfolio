import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Building2 } from "lucide-react";
import certificateImage from "../assets/api.png";

const INITIAL_VISIBLE = 6;

const certificates = [
    {
        id: "javascript-dicoding",
        category: "Web & Software",
        title: "Belajar Dasar Pemrograman JavaScript",
        issuer: "Dicoding Indonesia",
        date: "Dec 2024",
        dateTime: "2024-12",
        description: "Covers the fundamentals of JavaScript programming.",
        image: certificateImage,
        credentialUrl: "https://example.com/credential/javascript-dicoding",
    },
    {
        id: "laravel-vue-buildwithangga",
        category: "Web & Software",
        title: "Full-Stack Laravel 12 & Vue.js 3 Architecture",
        issuer: "BuildWithAngga / Tech Academy",
        date: "Jul 2026",
        dateTime: "2026-07",
        description: "Covers full-stack application architecture with Laravel and Vue.js.",
        image: certificateImage,
        credentialUrl: "https://example.com/credential/laravel-vue-buildwithangga",
    },
    {
        id: "ros2-telemetry",
        category: "Robotics & CAD",
        title: "ROS 2 Jazzy & Autonomous Robot Telemetry",
        issuer: "Open Robotics / Polman Lab",
        date: "Jun 2026",
        dateTime: "2026-06",
        description: "Covers ROS 2 and telemetry for autonomous robots.",
        image: certificateImage,
        credentialUrl: "https://example.com/credential/ros2-telemetry",
    },
    {
        id: "cisco-packet-tracer",
        category: "Networking",
        title: "Getting Started with Cisco Packet Tracer",
        issuer: "Cisco Networking Academy",
        date: "Aug 2026",
        dateTime: "2026-08",
        description: "Introductory course on building and simulating network topologies with Cisco Packet Tracer.",
        image: certificateImage,
        credentialUrl: "https://example.com/credential/cisco-packet-tracer",
    },
];

function Certificates() {
    const reduceMotion = useReducedMotion();
    const [showAll, setShowAll] = useState(false);

    const visibleCertificates = showAll ? certificates : certificates.slice(0, INITIAL_VISIBLE);
    const hasMore = certificates.length > INITIAL_VISIBLE;

    return (
        <section id="certificates" className="certificates-section" aria-labelledby="certificates-title">
            <div className="certificates-container">
                <div className="certificates-header">
                    <h2 id="certificates-title" className="certificates-title">
                        My <span>Certificate</span>
                    </h2>
                </div>

                <div className="certificates-list">
                    {visibleCertificates.map((certificate, index) => (
                        <motion.article
                            key={certificate.id}
                            className="certificate-card"
                            aria-labelledby={`${certificate.id}-title`}
                            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : (index % 3) * 0.05 }}
                        >
                            <div className="certificate-media">
                                <img
                                    className="certificate-image"
                                    src={certificate.image}
                                    alt={`${certificate.title} certificate`}
                                    width="1200"
                                    height="800"
                                    loading="lazy"
                                />
                            </div>

                            <div className="certificate-body">
                                <div className="certificate-topline">
                                    <span className="certificate-tag">{certificate.category}</span>
                                    <time className="certificate-date" dateTime={certificate.dateTime}>
                                        {certificate.date}
                                    </time>
                                </div>
                                <h3 id={`${certificate.id}-title`} className="certificate-title">
                                    {certificate.title}
                                </h3>
                                <p className="certificate-description">{certificate.description}</p>

                                <div className="certificate-footer">
                                    <p className="certificate-issuer">
                                        <Building2 size={16} aria-hidden="true" />
                                        <span>{certificate.issuer}</span>
                                    </p>
                                    <a
                                        className="certificate-button"
                                        href={certificate.credentialUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`View credential for ${certificate.title}, opens in a new tab`}
                                    >
                                        <span>Credential</span>
                                        <ArrowUpRight size={16} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {hasMore && (
                    <button
                        type="button"
                        className="certificate-button certificates-toggle"
                        aria-expanded={showAll}
                        onClick={() => setShowAll((current) => !current)}
                    >
                        {showAll ? "Show fewer" : "Show all certificates"}
                    </button>
                )}
            </div>
        </section>
    );
}

export default Certificates;