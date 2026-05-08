import { useState } from "react";
import {
    FaLaptopCode,
    FaTools,
    FaHeadset,
    FaGamepad
} from "react-icons/fa";

import { motion } from "framer-motion";

const servicesData = [
    {
        id: 1,
        title: "Soporte Técnico",
        icon: <FaHeadset />,
        description:
            "Soluciones rápidas y profesionales para equipos, redes y sistemas.",
        details: [
            "Mantenimiento preventivo",
            "Optimización de rendimiento",
            "Instalación de software",
            "Solución de errores"
        ]
    },
    {
        id: 2,
        title: "Reparación",
        icon: <FaTools />,
        description:
            "Diagnóstico y reparación especializada de computadores y laptops.",
        details: [
            "Cambio de componentes",
            "Formateo profesional",
            "Recuperación de datos",
            "Limpieza interna"
        ]
    },
    {
        id: 3,
        title: "Consolas",
        icon: <FaGamepad />,
        description:
            "Mantenimiento y optimización para consolas de videojuegos.",
        details: [
            "Limpieza profunda",
            "Cambio de pasta térmica",
            "Optimización de sistema",
            "Revisión de ventilación"
        ]
    },
    {
        id: 4,
        title: "Desarrollo Web",
        icon: <FaLaptopCode />,
        description:
            "Sitios web modernos, rápidos y visualmente impactantes.",
        details: [
            "Diseño responsivo",
            "React + Vite",
            "Landing pages premium",
            "Optimización SEO"
        ]
    }
];

function Services() {

    const [activeService, setActiveService] = useState(null);

    const toggleService = (id) => {
        setActiveService(activeService === id ? null : id);
    };

    // EFECTO 3D
    const handleMouseMove = (e) => {

        const card = e.currentTarget;

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 18) * -1;
        const rotateY = (x - centerX) / 18;

        card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
        `;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    };

    // RESET
    const handleMouseLeave = (e) => {

        e.currentTarget.style.transform =
            "rotateX(0deg) rotateY(0deg) translateY(0px)";
    };

    return (
        <section className="services" id="services">

            {/* HEADER */}
            <div className="services-header">

                <span className="services-badge">
                    SERVICIOS PROFESIONALES
                </span>

                <h2 className="services-title">
                    Soluciones Tecnológicas
                    <span> Modernas</span>
                </h2>

                <p className="services-subtitle">
                    Tecnología futurista enfocada en
                    rendimiento, diseño y experiencia premium.
                </p>

            </div>

            {/* GRID */}
            <div className="services-grid">

                {servicesData.map((service) => (

                    <motion.div
                        key={service.id}
                        className={`service-card ${activeService === service.id
                            ? "active"
                            : ""
                            }`}

                        onClick={() => toggleService(service.id)}

                        onMouseMove={handleMouseMove}

                        onMouseLeave={handleMouseLeave}

                        initial={{
                            opacity: 0,
                            y: 80
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.7,
                            delay: service.id * 0.12
                        }}

                        viewport={{
                            once: true,
                            amount: 0.2
                        }}
                    >

                        {/* GLOW */}
                        <div className="service-glow"></div>

                        {/* ICON */}
                        <div className="service-icon">
                            {service.icon}
                        </div>

                        {/* CONTENT */}
                        <h3>{service.title}</h3>

                        <p>{service.description}</p>

                        {/* DETAILS */}
                        <div
                            className={`service-details ${activeService === service.id
                                ? "show"
                                : ""
                                }`}
                        >
                            <ul>
                                {service.details.map((item, index) => (
                                    <li key={index}>
                                        ✦ {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </motion.div>

                ))}

            </div>

        </section>
    );
}

export default Services;