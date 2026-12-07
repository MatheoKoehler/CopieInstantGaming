const toggleBtn = document.getElementById("toggle-theme");
let index = 1;

toggleBtn.addEventListener("click", () => {
	if (index === 1) {
		document.documentElement.style.setProperty("--bg-color", "#ffffff");
        document.documentElement.style.setProperty("--text-color", "#424141");
		index = 0;
	} else {
		document.documentElement.style.setProperty("--bg-color", "#424141");
        document.documentElement.style.setProperty("--text-color","#ffffff")
		index = 1;
	}
});