import { motion } from "framer-motion";

function Hero() {
    return (
        <section className="hero" id="hero">

            {/* GLOW CENTRAL */}
            <div className="hero-glow"></div>

            {/* CONTENIDO */}
            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >

                {/* LOGO */}
                <motion.img
                    src="/Logo.jpg"
                    alt="MAICK"
                    className="hero-logo"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        duration: 1,
                        delay: 0.2
                    }}
                />

                {/* TITULO */}
                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        delay: 0.5
                    }}
                >
                    MAICK
                </motion.h1>

                {/* SUBTITULO */}
                <motion.p
                    className="hero-subtitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        duration: 1,
                        delay: 0.8
                    }}
                >
                    Infraestructura tecnológica moderna,
                    soporte especializado y experiencias digitales premium.
                </motion.p>

                {/* TEXTO DINÁMICO */}
                <motion.div
                    className="dynamic-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                        duration: 1,
                        delay: 1.1
                    }}
                >
                    Soporte • Reparación • Desarrollo Web
                </motion.div>

                {/* BOTONES */}
                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        delay: 1.4
                    }}
                >

                    <a
                        href="#services"
                        className="hero-btn primary"
                    >
                        Explorar Servicios
                    </a>

                    <a
                        href="#contact"
                        className="hero-btn secondary"
                    >
                        Contactar
                    </a>

                </motion.div>

            </motion.div>
        </section>
    );
}

export default Hero;