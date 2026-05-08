import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import Contact from "../components/sections/Contact";
import About from "../components/sections/About";
import Owner from "../components/sections/Owner";
import MagneticButton from "../components/MagneticButton";

/* EFECTOS PRO */
import RevealText from "../components/RevealText";
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingLights from "../components/FloatingLights";

function Home() {
    return (
        <>
            {/* FONDO PARTICLES */}
            <ParticlesBackground />


            {/* LUCES FLOTANTES */}
            <FloatingLights />

            {/* NAVBAR */}
            <Navbar />

            {/* HERO */}
            <Hero />

            {/* SOBRE NOSOTROS */}
            <About />

            {/* SERVICIOS */}
            <Services />

            {/* OWNER */}
            <Owner />

            {/* CONTACTO */}
            <Contact />
        </>
    );
}

export default Home;