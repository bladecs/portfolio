import Me from "../assets/me.png"
import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight } from "lucide-react"

function Hero() {
    const [isCompact, setIsCompact] = useState(() => window.matchMedia("(max-width: 1023px)").matches)
    const [activeRole, setActiveRole] = useState("fullstack")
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
        <section id="home" className="relative h-230 hero-section">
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
                <motion.img src={Me} alt="Hafizh" className="hero-image absolute bottom-0 z-2" {...entranceMotion(0.08, 0.96)} />
                <motion.div className="switch-container grid grid-cols-2 items-center absolute z-3 bottom-5 rounded-full px-3 py-2 bg-white/20 border-1 border-white backdrop-blur-md" {...entranceMotion(0.2, 0.98)}>
                    <motion.button
                        type="button"
                        className="switch-option relative flex min-w-0 items-center justify-center whitespace-nowrap rounded-full px-9 py-5 text-lg font-bold text-white"
                        aria-pressed={activeRole === "fullstack"}
                        onClick={() => setActiveRole("fullstack")}
                    >
                        {activeRole === "fullstack" && <motion.span layoutId="active-role-background" className="switch-active-background absolute inset-0 rounded-full bg-[var(--button)]" transition={{ type: "spring", stiffness: 320, damping: 36 }} />}
                        <span className="switch-option-content relative z-[1] flex items-center">
                            Fullstack Dev
                            <motion.span className="switch-arrow-wrap ml-2 inline-flex" animate={activeRole === "fullstack" ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -5, scale: 0.85 }} transition={{ duration: 0.2 }} aria-hidden="true">
                                <ArrowUpRight className="switch-arrow" />
                            </motion.span>
                        </span>
                    </motion.button>
                    <motion.button
                        type="button"
                        className="switch-option relative flex min-w-0 items-center justify-center whitespace-nowrap rounded-full px-9 py-5 text-lg font-bold text-white"
                        aria-pressed={activeRole === "robotic"}
                        onClick={() => setActiveRole("robotic")}
                    >
                        {activeRole === "robotic" && <motion.span layoutId="active-role-background" className="switch-active-background absolute inset-0 rounded-full bg-[var(--button)]" transition={{ type: "spring", stiffness: 320, damping: 36 }} />}
                        <span className="switch-option-content relative z-[1] flex items-center">
                            Robotic Designer
                            <motion.span className="switch-arrow-wrap ml-2 inline-flex" animate={activeRole === "robotic" ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -5, scale: 0.85 }} transition={{ duration: 0.2 }} aria-hidden="true">
                                <ArrowUpRight className="switch-arrow" />
                            </motion.span>
                        </span>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero;
