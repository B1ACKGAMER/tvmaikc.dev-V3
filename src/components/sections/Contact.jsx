import "../../styles/Contact.css";

import { motion } from "framer-motion";

import {
    FaEnvelope,
    FaWhatsapp,
    FaInstagram
} from "react-icons/fa";

function Contact() {

    return (
        <section id="contact" className="contact">

            {/* HEADER */}

            <div className="contact-header">

                <span className="contact-badge">
                    CONTACTO
                </span>

                <h2 className="contact-title">
                    Hablemos de tu
                    <span> próximo proyecto</span>
                </h2>

                <p className="contact-subtitle">
                    ¿Necesitas una página web, soporte técnico
                    o una solución digital? Escríbeme y
                    llevemos tu idea al siguiente nivel.
                </p>

            </div>

            {/* CONTENT */}

            <div className="contact-container">

                {/* FORM */}

                <motion.form
                    className="contact-form"

                    action="https://formsubmit.co/cristhianjuliangutierrez907@gmail.com"
                    method="POST"

                    initial={{
                        opacity: 0,
                        x: -40
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 0.7
                    }}

                    viewport={{ once: true }}
                >

                    <input
                        type="hidden"
                        name="_captcha"
                        value="false"
                    />

                    <input
                        type="hidden"
                        name="_template"
                        value="table"
                    />

                    <div className="input-group">

                        <input
                            type="text"
                            name="name"
                            required
                        />

                        <label>
                            Nombre
                        </label>

                    </div>

                    <div className="input-group">

                        <input
                            type="email"
                            name="email"
                            required
                        />

                        <label>
                            Correo Electrónico
                        </label>

                    </div>

                    <div className="input-group">

                        <textarea
                            name="message"
                            rows="6"
                            required
                        ></textarea>

                        <label>
                            Cuéntame sobre tu proyecto
                        </label>

                    </div>

                    <button
                        type="submit"
                        className="contact-submit"
                    >
                        Enviar Mensaje
                    </button>

                </motion.form>

                {/* INFO */}

                <motion.div
                    className="contact-info"

                    initial={{
                        opacity: 0,
                        x: 40
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 0.7
                    }}

                    viewport={{ once: true }}
                >

                    {/* EMAIL */}

                    <div className="contact-card">

                        <FaEnvelope className="contact-icon" />

                        <h3>Email</h3>

                        <p>
                            cristhianjuliangutierrez907@gmail.com
                        </p>

                        <a
                            href="mailto:cristhianjuliangutierrez907@gmail.com?subject=Contacto%20desde%20MAICK&body=Hola%20bienvenido%20a%20MAICK,%20¿en%20qué%20podemos%20ayudarte?"
                            className="contact-btn"
                        >
                            Enviar correo
                        </a>

                    </div>

                    {/* WHATSAPP */}

                    <div className="contact-card">

                        <FaWhatsapp className="contact-icon" />

                        <h3>WhatsApp</h3>

                        <p>
                            +57 321 876 2678
                        </p>

                        <a
                            href="https://wa.me/573218762678?text=Hola%20bienvenido%20a%20MAICK%20👋%20Nos%20alegra%20que%20te%20contactes%20con%20nosotros.%20Para%20continuar,%20por%20favor%20indícanos:%20tu%20nombre%20completo,%20correo%20electrónico%20y%20tu%20solicitud.%20Con%20gusto%20serás%20atendido."
                            target="_blank"
                            rel="noreferrer"
                            className="contact-btn"
                        >
                            Enviar mensaje
                        </a>

                    </div>

                    {/* INSTAGRAM */}

                    <div className="contact-card">

                        <FaInstagram className="contact-icon" />

                        <h3>Instagram</h3>

                        <p>
                            @tvmaick
                        </p>

                        <a
                            href="https://www.instagram.com/tvmaick/"
                            target="_blank"
                            rel="noreferrer"
                            className="contact-btn"
                        >
                            Ir al perfil
                        </a>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}

export default Contact;