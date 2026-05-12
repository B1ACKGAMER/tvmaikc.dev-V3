import {
    FaLaptopCode,
    FaStore,
    FaChartLine,
    FaGlobe,
    FaBriefcase,
    FaCalendarAlt,
    FaLayerGroup,
    FaRocket,
    FaMobileAlt,
    FaDatabase
} from "react-icons/fa";

import { motion } from "framer-motion";

const softwareServices = [
    {
        icon: <FaGlobe />,
        title: "Landing Pages",
        text: "Páginas modernas y enfocadas en conversión."
    },

    {
        icon: <FaChartLine />,
        title: "Dashboards",
        text: "Paneles administrativos visuales e inteligentes."
    },

    {
        icon: <FaDatabase />,
        title: "Sistemas Empresariales",
        text: "Soluciones escalables para empresas y negocios."
    },

    {
        icon: <FaLaptopCode />,
        title: "Aplicaciones Web",
        text: "Experiencias dinámicas y modernas."
    },

    {
        icon: <FaBriefcase />,
        title: "Portafolios",
        text: "Sitios profesionales con identidad visual."
    },

    {
        icon: <FaStore />,
        title: "Tiendas Virtuales",
        text: "Ecommerce optimizados para ventas."
    },

    {
        icon: <FaCalendarAlt />,
        title: "Reservas y Servicios",
        text: "Sistemas inteligentes de reservas online."
    }
];

const features = [
    {
        icon: <FaLayerGroup />,
        title: "Interfaces Modernas",
        text: "Diseños atractivos y adaptables."
    },

    {
        icon: <FaRocket />,
        title: "Optimización",
        text: "Aplicaciones rápidas y ligeras."
    },

    {
        icon: <FaMobileAlt />,
        title: "UX Profesional",
        text: "Experiencias intuitivas y fluidas."
    },

    {
        icon: <FaDatabase />,
        title: "Integración APIs",
        text: "Conexión con sistemas externos."
    }
];

function SoftwareDivision() {

    return (
        <section className="software-division">

            {/* HEADER */}
            <div className="software-header">

                <span className="software-badge">
                    DESARROLLO DE SOFTWARE
                </span>

                <h2 className="software-title">
                    Desarrollo Web
                    <span> Moderno</span>
                </h2>

                <p className="software-subtitle">
                    Creamos experiencias digitales modernas,
                    rápidas y visualmente impactantes enfocadas
                    en rendimiento, diseño y escalabilidad.
                </p>

            </div>

            {/* SERVICES */}
            <div className="software-grid">

                {softwareServices.map((service, index) => (

                    <motion.div
                        key={index}
                        className="software-card"

                        initial={{
                            opacity: 0,
                            y: 80
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.6,
                            delay: index * 0.1
                        }}

                        viewport={{
                            once: true
                        }}
                    >

                        <div className="software-glow"></div>

                        <div className="software-icon">
                            {service.icon}
                        </div>

                        <h3>{service.title}</h3>

                        <p>{service.text}</p>

                    </motion.div>

                ))}

            </div>

            {/* FEATURES */}
            <div className="software-features">

                {features.map((feature, index) => (

                    <motion.div
                        key={index}
                        className="feature-card"

                        initial={{
                            opacity: 0,
                            y: 50
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.5,
                            delay: index * 0.1
                        }}

                        viewport={{
                            once: true
                        }}
                    >

                        <div className="feature-icon">
                            {feature.icon}
                        </div>

                        <h4>{feature.title}</h4>

                        <p>{feature.text}</p>

                    </motion.div>

                ))}

            </div>

            {/* CTA */}
            <div className="software-cta">

                <h3>
                    ¿Tienes un proyecto en mente?
                </h3>

                <p>
                    Construyamos una solución moderna y profesional.
                </p>

                <a
                    href="#contact"
                    className="software-btn"
                >
                    Solicitar Servicio
                </a>

            </div>

        </section>
    );
}

export default SoftwareDivision;