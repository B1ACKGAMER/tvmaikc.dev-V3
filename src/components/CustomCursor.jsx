import { useEffect, useState } from "react";

function CustomCursor() {

    const [position, setPosition] = useState({
        x: 0,
        y: 0,
    });

    const [hovering, setHovering] = useState(false);

    useEffect(() => {

        const moveCursor = (e) => {
            setPosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        const handleMouseOver = () => {
            setHovering(true);
        };

        const handleMouseLeave = () => {
            setHovering(false);
        };

        window.addEventListener("mousemove", moveCursor);

        const interactiveElements = document.querySelectorAll(
            "a, button, .card"
        );

        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", handleMouseOver);
            el.addEventListener("mouseleave", handleMouseLeave);
        });

        return () => {

            window.removeEventListener("mousemove", moveCursor);

            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleMouseOver);
                el.removeEventListener("mouseleave", handleMouseLeave);
            });

        };

    }, []);

    return (
        <div
            className={`custom-cursor ${hovering ? "active" : ""}`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        ></div>
    );
}

export default CustomCursor;