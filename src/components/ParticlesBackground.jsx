import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticlesBackground() {
    const particlesInit = async (main) => {
        await loadFull(main);
    };

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            options={{
                background: {
                    color: {
                        value: "transparent",
                    },
                },

                fpsLimit: 60,

                particles: {
                    color: {
                        value: "#00f7ff",
                    },

                    links: {
                        color: "#00f7ff",
                        distance: 120,
                        enable: true,
                        opacity: 0.2,
                        width: 1,
                    },

                    move: {
                        direction: "none",
                        enable: true,
                        outModes: {
                            default: "bounce",
                        },
                        random: false,
                        speed: 1,
                        straight: false,
                    },

                    number: {
                        density: {
                            enable: true,
                            area: 800,
                        },
                        value: 45,
                    },

                    opacity: {
                        value: 0.2,
                    },

                    shape: {
                        type: "circle",
                    },

                    size: {
                        value: { min: 1, max: 3 },
                    },
                },

                detectRetina: true,
            }}
        />
    );
}

export default ParticlesBackground;