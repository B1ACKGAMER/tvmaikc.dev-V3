import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Contact from "../components/sections/Contact";
import About from "../components/sections/About";
import Owner from "../components/sections/Owner";
import ServicesDivision from "../components/sections/ServicesDivision";
import Portfolio from "../components/sections/Portfolio";
import Stats from "../components/sections/Stats";

/* EFECTOS */
import ParticlesBackground from "../components/ParticlesBackground";
import FloatingLights from "../components/FloatingLights";

function Home() {
    return (
        <>
            {/* FONDO */}
            <ParticlesBackground />

            {/* LUCES */}
            <FloatingLights />

            {/* NAVBAR */}
            <Navbar />

            {/* HERO */}
            <Hero />

            {/* ABOUT */}
            <About />

            {/* SERVICIOS */}
            <ServicesDivision />

            {/* OWNER */}
            <Owner />

            {/* CONTACTO */}
            <Contact />

            {/* PORTAFOLIO */}
            <Portfolio />

            {/* STAST */}
            <Stats />
        </>
    );
}

export default Home;