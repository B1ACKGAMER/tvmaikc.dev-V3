import { motion } from "framer-motion";

function RevealText({ text }) {

    return (
        <h1 className="hero-title">

            {text.split("").map((char, index) => (

                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: index * 0.08,
                        duration: 0.5,
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>

            ))}

        </h1>
    );
}

export default RevealText;