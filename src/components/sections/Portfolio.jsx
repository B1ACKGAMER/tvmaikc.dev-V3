import "../../styles/Portfolio.css";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Dashboard Empresarial",
        category: "Web App",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    },

    {
        title: "Landing Page Moderna",
        category: "Frontend",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
    },

    {
        title: "Sistema de Reservas",
        category: "Software",
        image:
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
    },
];

function Portfolio() {

    return (
        <section className="portfolio" id="portfolio">

            {/* HEADER */}

            <div className="portfolio-header">

                <span className="portfolio-badge">
                    PORTAFOLIO
                </span>

                <h2 className="portfolio-title">
                    Proyectos
                    <span> Destacados</span>
                </h2>

                <p className="portfolio-subtitle">
                    Diseños modernos, experiencias digitales
                    premium y soluciones enfocadas en rendimiento.
                </p>

            </div>

            {/* GRID */}

            <div className="portfolio-grid">

                {projects.map((project, index) => (

                    <motion.div
                        className="portfolio-card"
                        key={index}

                        initial={{
                            opacity: 0,
                            y: 50
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.6,
                            delay: index * 0.2
                        }}

                        viewport={{ once: true }}
                    >

                        <img
                            src={project.image}
                            alt={project.title}
                        />

                        <div className="portfolio-overlay">

                            <span>
                                {project.category}
                            </span>

                            <h3>
                                {project.title}
                            </h3>

                        </div>

                    </motion.div>

                ))}

            </div>

        </section>
    );
}

export default Portfolio;