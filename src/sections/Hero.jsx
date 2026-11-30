import Me from "../assets/me.png"
import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

function Hero() {
    const [isCompact, setIsCompact] = useState(() => window.matchMedia("(max-width: 1023px)").matches)
    const reduceMotion = useReducedMotion()

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 1023px)")
        const updateViewport = (event) => setIsCompact(event.matches)

        mediaQuery.addEventListener("change", updateViewport)
        return () => mediaQuery.removeEventListener("change", updateViewport)
    }, [])

    const entranceMotion = (delay = 0, initialScale = 1) => !reduceMotion
        ? {
            initial: { opacity: 0, y: isCompact ? 18 : 24, scale: initialScale },
            animate: { opacity: 1, y: 0, scale: 1 },
            transition: { duration: isCompact ? 0.55 : 0.8, ease: "easeOut", delay },
        }
        : { initial: false }

    const arcMotion = (delay = 0) => !isCompact && !reduceMotion
        ? {
            initial: { opacity: 0, scaleY: 0.08 },
            animate: { opacity: 1, scaleY: 1 },
            transition: { duration: 0.9, ease: "easeOut", delay },
        }
        : { initial: false }

    return (
        <section id="hero" className="relative h-230 hero-section">
            <div className="lyr-0 flex justify-center">
                <motion.div className="title absolute z-1 top-45" {...entranceMotion()}>
                    <h1 className="text-8xl font-bold text-center text-white">I'm <span className="text-[var(--secondary)]">Hafizh</span>, <br/> Fullstack Developer</h1>
                </motion.div>
                <div className="arch w-full absolute z-1 bottom-0">
                    <motion.span className="loader__arc loader__arc--outer" {...arcMotion()} />
                    <motion.span className="loader__arc loader__arc--middle" {...arcMotion(0.14)} />
                    <motion.span className="loader__arc loader__arc--inner" {...arcMotion(0.28)} />
                </div>
                <motion.div className="caption flex flex-row justify-between absolute z-1 bottom-65 w-full px-20" {...entranceMotion(0.12)}>
                    <p className="caption-copy text-white text-2xl w-130 text-justify font-semibold">
                        <span className="quote-mark text-8xl text-white font-bold">"</span>
                        <br className="quote-break" />
                        Bridging software engineering and functional 3D robotics building scalable web systems and precision mechanical designs from concept to deployment.
                    </p>
                    <div className="stat flex flex-col justify-center items-end">
                        <h1 className="text-8xl font-bold text-white">10<span className="text-[var(--secondary)]">+</span></h1>
                        <h1 className="text-3xl font-bold text-white">Completed Projects</h1>
                        <h3 className="text-white text-lg font-regular">Landing Page & Custom System</h3>
                    </div>
                </motion.div>
                <motion.img src={Me} alt="Hafizh" className="hero-image absolute bottom-0 z-10" {...entranceMotion(0.08, 0.96)} />
            </div>
        </section>
    )
}

export default Hero;
