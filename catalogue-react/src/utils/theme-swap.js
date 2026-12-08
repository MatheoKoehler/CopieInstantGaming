export function themeSwap() {
	const bouton = document.querySelector("#toggle-theme");

	bouton.addEventListener("click", function () {
		document.body.classList.toggle("light-mode");
	});
}
