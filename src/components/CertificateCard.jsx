import { ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

function CertificateCard({ certificate, index = 0 }) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.article
            className="certificate-card"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut", delay: reduceMotion ? 0 : index * 0.08 }}
        >
            <div className="certificate-card-image-wrap">
                <img className="certificate-card-image" src={certificate.image} alt={certificate.imageAlt ?? certificate.title} loading="lazy" />
            </div>
            <div className="certificate-card-content">
                <p className="certificate-card-eyebrow">Certificate</p>
                <h3>{certificate.title}</h3>
                <p className="certificate-card-description">{certificate.description}</p>
                {certificate.credentialUrl ? (
                    <a className="certificate-credential-button" href={certificate.credentialUrl} target="_blank" rel="noreferrer">
                        View credential
                        <ExternalLink size={17} aria-hidden="true" />
                    </a>
                ) : (
                    <button className="certificate-credential-button" type="button" disabled>
                        Credential link not added
                    </button>
                )}
            </div>
        </motion.article>
    );
}

export default CertificateCard;
