import "../../styles/Footer.css";

import {
    FaGithub,
    FaInstagram,
    FaWhatsapp,
    FaEnvelope
} from "react-icons/fa";

function Footer() {

    return (
        <footer className="footer">

            {/* GLOW */}
            <div className="footer-glow"></div>

            {/* TOP */}
            <div className="footer-top">

                {/* BRAND */}
                <div className="footer-brand">

                    <h2>
                        MAIKC DEV
                    </h2>

                    <p>
                        Desarrollo web moderno, soluciones digitales
                        y soporte tecnológico profesional.
                    </p>

                </div>

                {/* LINKS */}
                <div className="footer-links">

                    <h3>Navegación</h3>

                    <a href="#home">
                        Inicio
                    </a>

                    <a href="#services">
                        Servicios
                    </a>

                    <a href="#contact">
                        Contacto
                    </a>

                </div>

                {/* CONTACT */}
                <div className="footer-contact">

                    <h3>Contacto</h3>

                    <p>
                        cristhianjuliangutierrez907@gmail.com
                    </p>

                    <p>
                        Cali, Colombia
                    </p>

                </div>

                {/* SOCIAL */}
                <div className="footer-social">

                    <h3>Redes</h3>

                    <div className="social-icons">

                        {/* GITHUB */}
                        <a
                            href="https://github.com/"
                            target="_blank"
                            rel="noreferrer"
                            title="GitHub"
                        >
                            <FaGithub />
                        </a>

                        {/* INSTAGRAM */}
                        <a
                            href="https://www.instagram.com/tvmaick/"
                            target="_blank"
                            rel="noreferrer"
                            title="Instagram"
                        >
                            <FaInstagram />
                        </a>

                        {/* WHATSAPP */}
                        <a
                            href="https://wa.me/573218762678?text=Hola%20bienvenido%20a%20MAICK%20👋%20Nos%20alegra%20que%20te%20contactes%20con%20nosotros.%20Para%20continuar,%20por%20favor%20indícanos:%20tu%20nombre%20completo,%20correo%20electrónico%20y%20tu%20solicitud.%20Con%20gusto%20serás%20atendido."
                            target="_blank"
                            rel="noreferrer"
                            title="WhatsApp"
                        >
                            <FaWhatsapp />
                        </a>

                        {/* EMAIL */}
                        <a
                            href="mailto:cristhianjuliangutierrez907@gmail.com?subject=Contacto%20desde%20MAICK&body=Hola%20bienvenido%20a%20MAICK,%20¿en%20qué%20podemos%20ayudarte?"
                            title="Correo"
                        >
                            <FaEnvelope />
                        </a>

                    </div>

                </div>

            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">

                <p>
                    © 2026 MAIKC DEV — Todos los derechos reservados.
                </p>

            </div>

        </footer>
    );
}

export default Footer;