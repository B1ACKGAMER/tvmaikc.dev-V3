import { motion } from "framer-motion";

function Loader() {
    return (
        <motion.div
            className="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
        >
            <motion.img
                src="/Logo.jpg"
                alt="MAICK"
                className="loader-logo"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                    duration: 1,
                    repeat: Infinity,
                    repeatType: "reverse",
                }}
            />

            <motion.h1
                className="loader-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                MAICK
            </motion.h1>

            <div className="loader-bar">
                <div className="loader-progress"></div>
            </div>
        </motion.div>
    );
}

export default Loader;