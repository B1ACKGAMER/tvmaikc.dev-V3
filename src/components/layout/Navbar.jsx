import { useState, useEffect } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("");

    useEffect(() => {
        const handleScroll = () => {

            // Detectar scroll navbar
            setScrolled(window.scrollY > 50);

            // Detectar sección activa
            const sections = ["services", "about", "contact"];
            let current = "";

            sections.forEach((id) => {
                const section = document.getElementById(id);

                if (section) {
                    const top = section.offsetTop - 120;

                    if (window.scrollY >= top) {
                        current = id;
                    }
                }
            });

            setActive(current);
        };

        window.addEventListener("scroll", handleScroll);

        // Ejecutar una vez al cargar
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>

            {/* LOGO */}
            <div className="logo-container">
                <img src="/Logo.jpg" alt="logo" className="logo-img" />
            </div>

            {/* LINKS DESKTOP */}
            <div className="nav-links">
                <a
                    href="#services"
                    className={active === "services" ? "active" : ""}
                >
                    Servicios
                </a>

                <a
                    href="#about"
                    className={active === "about" ? "active" : ""}
                >
                    Sobre
                </a>

                <a
                    href="#contact"
                    className={active === "contact" ? "active" : ""}
                >
                    Contacto
                </a>
            </div>

            {/* BOTÓN HAMBURGUESA */}
            <div
                className="menu-toggle"
                onClick={() => setOpen(!open)}
            >
                <span className={open ? "line open" : "line"}></span>
                <span className={open ? "line open" : "line"}></span>
                <span className={open ? "line open" : "line"}></span>
            </div>

            {/* MENÚ MOBILE */}
            {open && (
                <div className="mobile-menu">
                    <a href="#services" onClick={() => setOpen(false)}>
                        Servicios
                    </a>

                    <a href="#about" onClick={() => setOpen(false)}>
                        Sobre
                    </a>

                    <a href="#contact" onClick={() => setOpen(false)}>
                        Contacto
                    </a>
                </div>
            )}
        </nav>
    );
}

export default Navbar;