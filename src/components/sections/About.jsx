import { FaFire, FaRocket, FaLock } from "react-icons/fa";
import { motion } from "framer-motion";

function About() {
    return (
        <motion.section
            id="about"
            className="about"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
        >
            <h2 className="about-title">Sobre MAICK</h2>

            <p className="about-text">
                En MAICK creemos en hacer las cosas bien desde el primer momento.
                Somos una marca en crecimiento con visión profesional, enfocada en
                brindar soluciones tecnológicas confiables y generar confianza en
                cada cliente.
            </p>

            <div className="about-grid">
                <div className="about-card">
                    <FaFire className="about-icon" />

                    <h3>Pasión por la calidad</h3>

                    <p>
                        Nos apasiona ofrecer resultados de alta calidad, cuidando cada detalle para garantizar excelencia y satisfacción en cada servicio que brindamos.
                    </p>
                </div>

                <div className="about-card">
                    <FaRocket className="about-icon" />

                    <h3>Crecimiento constante</h3>

                    <p>
                        Aunque somos una empresa en crecimiento, trabajamos con disciplina, compromiso y dedicación para posicionarnos en el mercado y crecer de la mano junto a nuestros clientes.
                    </p>
                </div>

                <div className="about-card">
                    <FaLock className="about-icon" />

                    <h3>Confianza y seguridad</h3>

                    <p>
                        Garantizamos confidencialidad, responsabilidad y seguridad en cada proceso, brindando confianza y respaldo en cada servicio que realizamos.
                    </p>
                </div>
            </div>
        </motion.section>
    );
}

export default About;