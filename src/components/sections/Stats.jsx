import "../../styles/Stats.css";

import { motion } from "framer-motion";

const stats = [
    {
        number: "10+",
        title: "Proyectos",
    },

    {
        number: "100%",
        title: "Compromiso",
    },

    {
        number: "24/7",
        title: "Soporte",
    },

    {
        number: "2026",
        title: "Innovación",
    },
];

function Stats() {

    return (
        <section className="stats">

            <div className="stats-grid">

                {stats.map((item, index) => (

                    <motion.div
                        className="stats-card"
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
                            delay: index * 0.15
                        }}

                        viewport={{ once: true }}
                    >

                        <h2>
                            {item.number}
                        </h2>

                        <p>
                            {item.title}
                        </p>

                    </motion.div>

                ))}

            </div>

        </section>
    );
}

export default Stats;