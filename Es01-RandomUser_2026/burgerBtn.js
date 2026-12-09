"use strict"

burgerBtn.addEventListener("click", function () {
	const isOpen = navLinks.classList.toggle("open");
	burgerBtn.classList.toggle("open", isOpen);
	burgerBtn.setAttribute("aria-expanded", isOpen);
});
for (const link of navLinks.querySelectorAll("a")) {
	link.addEventListener("click", function () {
		navLinks.classList.remove("open");
		burgerBtn.classList.remove("open");
		burgerBtn.setAttribute("aria-expanded", "false");
	});
}