import { useEffect, useState } from "react";

import Home from "./pages/Home";

import CustomCursor from "./components/CustomCursor";
import Loader from "./components/Loader";

function App() {

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const timer = setTimeout(() => {
            setLoading(false);
        }, 3000);

        const moveGlow = (e) => {

            document.body.style.setProperty(
                "--x",
                `${e.clientX}px`
            );

            document.body.style.setProperty(
                "--y",
                `${e.clientY}px`
            );

        };

        window.addEventListener("mousemove", moveGlow);

        return () => {
            clearTimeout(timer);
            window.removeEventListener("mousemove", moveGlow);
        };

    }, []);

    if (loading) {
        return <Loader />;
    }

    return (
        <>
            <CustomCursor />

            {/* HOME */}
            <Home />
        </>
    );
}

export default App;