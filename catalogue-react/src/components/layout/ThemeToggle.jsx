import "./ThemeToggle.css";
import { useEffect, useState     } from "react";

export default function ThemeToggle() {
    const [isLightMode, setIsLightMode] = useState(document.body.classList.contains("light-mode"));
    const toggleTheme = () => { 
        document.body.classList.toggle("light-mode");
        setIsLightMode(document.body.classList.contains("light-mode"));
    };
    useEffect(() => {
        const bouton = document.querySelector("#toggle-theme");
        bouton.addEventListener("click", toggleTheme);
        return () => {
            bouton.removeEventListener("click", toggleTheme);
        };
    }, []);

	return (
		<div className="theme-toggle">
			<button className="header-right-link" id="toggle-theme" type="button" aria-label="Changer le thème">
                {isLightMode ? <i className="fa-regular fa-moon"></i> : <i className="fa-regular fa-sun"></i>}
            </button>
		</div>
	);
}