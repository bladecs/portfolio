import logo from "../assets/logo.jpeg"
import { Contact } from 'lucide-react'
import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'motion/react'

const links = [
    {
        label: "Home",
        id: "home"
    },
    {
        label: "About Me",
        id: "about"
    },
    {
        label: "Skills",
        id: "skills"
    },
    {
        label: "Projects",
        id: "projects"
    },
    {
        label: "Certificate",
        id: "certificate"
    }
]

function Navbar() {
    const [activeLink, setActiveLink] = useState("home")
    const [menuOpen, setMenuOpen] = useState(false)
    const [navHidden, setNavHidden] = useState(false)

    useEffect(() => {
        let lastScrollY = window.scrollY

        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY < 40) {
                setNavHidden(false)
                setMenuOpen(false)
            } else if (currentScrollY > lastScrollY + 4) {
                setNavHidden(true)
                setMenuOpen(false)
            } else if (currentScrollY < lastScrollY - 4) {
                setNavHidden(false)
            }

            lastScrollY = currentScrollY
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const selectLink = (id) => {
        setActiveLink(id)
        setMenuOpen(false)
    }

    return (
        <motion.nav
            initial={false}
            animate={{ y: navHidden ? "-110%" : "0%", opacity: navHidden ? 0 : 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ pointerEvents: navHidden ? "none" : "auto" }}
            className="fixed top-0 z-[99] w-full px-4 py-4 text-white font-[var(--poppins)] font-bold lg:px-10 lg:py-6"
        >
            <div className="nav-container relative flex w-full flex-row items-center justify-between rounded-full bg-[var(--navbar)] px-4 py-3">
                <div className="in-1 flex flex-row items-center gap-4">
                    <img className="h-10 w-10 rounded-full bg-white object-cover lg:h-16 lg:w-16" src={logo} alt="Logo" />
                    <h1 className="text-lg sm:text-xl lg:text-2xl">My Portfolio</h1>
                </div>
                <ul className="in-2 hidden flex-row items-center justify-between gap-2 xl:gap-5 lg:flex">
                    {
                        links.map(({label,id}) => (
                            <li key={id}>
                                <a 
                                    href={`#${id}`}
                                    className={`rounded-full px-4 py-2 hover:bg-white hover:text-[var(--navbar)] ${activeLink === id ? "bg-white text-[var(--navbar)]" : ""}`}
                                    onClick={() => selectLink(id)}
                                >
                                    {label}
                                </a>
                            </li>
                        ))
                    }
                </ul>
                <a className="hidden items-center gap-2 rounded-full bg-white px-6 py-5 text-[var(--navbar)] lg:flex" href="#contact" onClick={() => selectLink('contact')}>                 
                    Contact Me
                    <Contact size={24} className="text-[var(--navbar)]"/>   
                </a>

                <button
                    type="button"
                    className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full transition-colors hover:bg-white/10 lg:hidden"
                    aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <motion.span className="h-0.5 w-5 rounded bg-white" animate={menuOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.2 }} />
                    <motion.span className="h-0.5 w-5 rounded bg-white" animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.15 }} />
                    <motion.span className="h-0.5 w-5 rounded bg-white" animate={menuOpen ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.2 }} />
                </button>

                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            id="mobile-navigation"
                            className="absolute left-0 right-0 top-full mt-3 overflow-hidden rounded-3xl bg-[var(--navbar)] shadow-lg lg:hidden"
                            initial={{ opacity: 0, y: -8, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -8, height: 0 }}
                            transition={{ duration: 0.22, ease: 'easeInOut' }}
                        >
                            <ul className="flex flex-col gap-2 p-4">
                                {links.map(({ label, id }) => (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            className={`block rounded-full px-4 py-3 transition-colors hover:bg-white hover:text-[var(--navbar)] ${activeLink === id ? 'bg-white text-[var(--navbar)]' : ''}`}
                                            onClick={() => selectLink(id)}
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                                <li>
                                    <div className="line w-full h-1 bg-white rounded-full my-3"></div>
                                </li>
                                <li>
                                    <a
                                        href="#contact"
                                        className="flex items-center justify-between rounded-full bg-white px-4 py-3 text-[var(--navbar)]"
                                        onClick={() => selectLink('contact')}
                                    >
                                        Contact Me
                                        <Contact size={20} />
                                    </a>
                                </li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    )
}

export default Navbar;
