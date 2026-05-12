import "../../styles/ServicesDivision.css";
import { motion } from "framer-motion";
import { useRef } from "react";

import {
    FaLaptopCode,
    FaRocket,
    FaChartLine,
    FaShoppingCart,
    FaCalendarAlt,
    FaBolt,
    FaDesktop,
    FaWifi,
    FaShieldAlt,
    FaTools,
    FaDownload,
    FaCloud


} from "react-icons/fa";

function TiltCard({ children, className }) {

    const cardRef = useRef(null);

    const handleMouseMove = (e) => {

        const card = cardRef.current;

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        /* ROTACION */

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 18) * -1;
        const rotateY = (x - centerX) / 18;

        card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
    `;

        /* GLOW */

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
    };

    const resetCard = () => {

        const card = cardRef.current;

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;
    };

    return (
        <div
            ref={cardRef}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetCard}
        >
            {children}
        </div>
    );
}

function ServicesDivision() {

    const softwareServices = [
        {
            icon: <FaLaptopCode />,
            title: "Frontend Moderno",
            description:
                "Interfaces modernas, rápidas y adaptables para cualquier dispositivo.",
        },
        {
            icon: <FaRocket />,
            title: "Landing Pages",
            description:
                "Páginas profesionales enfocadas en conversión y presencia digital.",
        },
        {
            icon: <FaChartLine />,
            title: "Dashboards",
            description:
                "Paneles administrativos modernos para controlar procesos y estadísticas.",
        },
        {
            icon: <FaShoppingCart />,
            title: "Tiendas Virtuales",
            description:
                "E-commerce personalizados con diseño moderno y experiencia fluida.",
        },
        {
            icon: <FaCalendarAlt />,
            title: "Sistemas de Reservas",
            description:
                "Plataformas para citas, reservas y gestión de servicios.",
        },
        {
            icon: <FaBolt />,
            title: "Aplicaciones Web",
            description:
                "Desarrollo de sistemas interactivos para automatizar procesos.",
        },
    ];

    const supportServices = [
        {
            icon: <FaDesktop />,
            title: "Mantenimiento PC",
            description:
                "Optimización, limpieza y mantenimiento preventivo y correctivo.",
        },
        {
            icon: <FaWifi />,
            title: "Redes e Internet",
            description:
                "Configuración de redes, routers y conectividad empresarial.",
        },
        {
            icon: <FaShieldAlt />,
            title: "Seguridad",
            description:
                "Protección básica, antivirus y buenas prácticas de seguridad.",
        },
        {
            icon: <FaTools />,
            title: "Soporte Remoto",
            description:
                "Atención rápida para solución de problemas técnicos.",
        },
        {
            icon: <FaDownload />,
            title: "Instalación Software",
            description:
                "Configuración de programas, drivers y herramientas.",
        },
        {
            icon: <FaCloud />,
            title: "Respaldos",
            description:
                "Copias de seguridad y recuperación de información importante.",
        },
    ];

    return (
        <section id="services" className="services-division">

            {/* HEADER */}
            <div className="division-header">

                <span className="division-badge">
                    SERVICIOS PROFESIONALES
                </span>

                <h2 className="division-title">
                    Soluciones en
                    <br />
                    Desarrollo y Soporte
                </h2>

                <p className="division-subtitle">
                    Creamos soluciones modernas enfocadas en desarrollo
                    de software, diseño web y soporte técnico profesional.
                </p>

            </div>

            {/* DESARROLLO */}
            <div className="division-block software-block">

                <div className="division-top">

                    <div>

                        <span className="division-mini">
                            DESARROLLO
                        </span>

                        <h3>
                            Desarrollo de Software
                        </h3>

                        <p>
                            Diseñamos soluciones digitales modernas,
                            rápidas y escalables para empresas,
                            marcas personales y negocios.
                        </p>

                    </div>

                    <a href="#contact" className="division-btn">

                        <span className="btn-glow"></span>

                        <span className="btn-text">
                            Solicitar Proyecto
                        </span>

                    </a>

                </div>

                <div className="division-grid">

                    {softwareServices.map((service, index) => (
                        <motion.div
                            className="division-card"
                            key={index}

                            initial={{
                                opacity: 0,
                                y: 40
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: 0.5,
                                delay: index * 0.1
                            }}

                            viewport={{ once: true }}
                        >

                            <div className="division-icon">
                                {service.icon}
                            </div>

                            <h4>{service.title}</h4>

                            <p>{service.description}</p>

                        </motion.div>
                    ))}

                </div>

            </div>

            {/* SOPORTE TECNICO */}
            <div className="division-block support-block">

                <div className="division-top">

                    <div>

                        <span className="division-mini">
                            SOPORTE TÉCNICO
                        </span>

                        <h3>
                            Servicios Técnicos
                        </h3>

                        <p>
                            Brindamos soporte tecnológico profesional
                            para hogares, negocios y empresas.
                        </p>

                    </div>

                    <a href="#contact" className="division-btn">

                        <span className="btn-glow"></span>

                        <span className="btn-text">
                            Solicitar Soporte
                        </span>

                    </a>

                </div>

                <div className="division-grid">

                    {supportServices.map((service, index) => (
                        <motion.div
                            className="division-card"
                            key={index}

                            initial={{
                                opacity: 0,
                                y: 40
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: 0.5,
                                delay: index * 0.1
                            }}

                            viewport={{ once: true }}
                        >

                            <div className="division-icon">
                                {service.icon}
                            </div>

                            <h4>{service.title}</h4>

                            <p>{service.description}</p>

                        </motion.div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default ServicesDivision;