"use strict";

const tbody = document.querySelector("tbody");
const genderInputs = document.querySelectorAll('input[type="radio"][name="gender"]');
genderInputs[0].checked = true;

let people;
let gender = "";
let currentSlide = 0;
let totalSlides = 0;
let autoplayTimer = null;
let isPlaying = true;

btnSearch.addEventListener("click", loadUsers);
btnReset.addEventListener("click", resetFilters);
resultsRange.addEventListener("change", function () { resultsCount.textContent = resultsRange.value; });
for (const item of genderInputs) {
	item.addEventListener("change", function () { gender = item.value; });
}

btnCarouselPrev.addEventListener("click", prevSlide);
btnCarouselNext.addEventListener("click", nextSlide);
btnCarouselPlayPause.addEventListener("click", toggleAutoplay);
userCarousel.addEventListener("mouseenter", function () { clearInterval(autoplayTimer); });
userCarousel.addEventListener("mouseleave", function () {
	if (isPlaying) startAutoplay();
});

loadNat();
loadUsers();

async function loadUsers() {
	people = await getData();
	if (people && people.results) {
		fillCarousel(people.results);
		fillTable(people.results);
	}
}

async function getData() {
	let url = "https://randomuser.me/api";
	let params = {
		"results": resultsCount.textContent,
		"gender": gender,
		"nat": filterNat.value
	};

	try {
		const response = await axios.get(url, { params });
		return response.data;
	} catch (error) {
		alert(error);
	}
}

function fillTable(users)
{
	tbody.innerHTML = "";
		for (let person of users) {
			let tr = document.createElement("tr");
			tbody.appendChild(tr);
			let td = document.createElement("td");
			tr.appendChild(td);
			td.textContent = person.name.first + " " + person.name.last;
			td = document.createElement("td");
			tr.appendChild(td);
			td.textContent = person.location.city;
			td = document.createElement("td");
			tr.appendChild(td);
			td.textContent = person.location.country;
			td = document.createElement("td");
			tr.appendChild(td);
			td.textContent = person.nat;
		}
}

function fillCarousel(users) {
	carouselTrack.innerHTML = "";
	carouselIndicators.innerHTML = "";
	currentSlide = 0;
	totalSlides = users.length;

	users.forEach((person, index) => {
		const slide = document.createElement("div");
		slide.className = "carousel-slide";

		const fullName = `${person.name.title} ${person.name.first} ${person.name.last}`;
		const location = `${person.location.city}, ${person.location.country}`;

		slide.innerHTML = `
			<article class="user-card">
				<img src="${person.picture.large}" alt="Foto di ${fullName}" class="user-card-avatar" />
				<div class="user-card-body">
					<div class="user-card-header">
						<h2 class="user-card-name">${fullName}</h2>
						<span class="badge">${person.nat}</span>
						<span class="badge">${person.dob.age} anni</span>
					</div>
					<p class="user-card-meta"><strong>Città:</strong> ${location}</p>
					<p class="user-card-meta"><strong>Email:</strong> ${person.email}</p>
					<p class="user-card-meta"><strong>Telefono:</strong> ${person.phone}</p>
				</div>
			</article>
		`;
		carouselTrack.appendChild(slide);

		if (users.length <= 20) {
			const dot = document.createElement("button");
			dot.type = "button";
			dot.className = index === 0 ? "carousel-dot active" : "carousel-dot";
			dot.setAttribute("aria-label", `Vai alla card ${index + 1}`);
			dot.addEventListener("click", () => goToSlide(index));
			carouselIndicators.appendChild(dot);
		}
	});

	updateCarouselPosition();
	if (isPlaying) startAutoplay();
}

function goToSlide(index) {
	if (totalSlides === 0) return;
	currentSlide = (index + totalSlides) % totalSlides;
	updateCarouselPosition();
}

function nextSlide() {
	goToSlide(currentSlide + 1);
}

function prevSlide() {
	goToSlide(currentSlide - 1);
}

function updateCarouselPosition() {
	carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

	carouselCounter.textContent = totalSlides > 0 ? `${currentSlide + 1} / ${totalSlides}` : "0 / 0";

	const dots = carouselIndicators.querySelectorAll(".carousel-dot");
	dots.forEach((dot, idx) => {
		dot.classList.toggle("active", idx === currentSlide);
	});
}

function startAutoplay() {
	clearInterval(autoplayTimer);
	if (totalSlides > 1) {
		autoplayTimer = setInterval(nextSlide, 4000);
	}
}

function toggleAutoplay() {
	isPlaying = !isPlaying;
	if (isPlaying) {
		btnCarouselPlayPause.innerHTML = "&#10074;&#10074;";
		btnCarouselPlayPause.setAttribute("aria-label", "Pausa autoplay");
		startAutoplay();
	} else {
		btnCarouselPlayPause.innerHTML = "&#9654;";
		btnCarouselPlayPause.setAttribute("aria-label", "Avvia autoplay");
		clearInterval(autoplayTimer);
	}
}

function loadNat() {
	const nationalities = {
		AU: "Australia",
		BR: "Brasile",
		CA: "Canada",
		CH: "Svizzera",
		DE: "Germania",
		DK: "Danimarca",
		ES: "Spagna",
		FI: "Finlandia",
		FR: "Francia",
		GB: "Regno Unito",
		IE: "Irlanda",
		IN: "India",
		IR: "Iran",
		MX: "Messico",
		NL: "Paesi Bassi",
		NO: "Norvegia",
		NZ: "Nuova Zelanda",
		RS: "Serbia",
		TR: "Turchia",
		UA: "Ucraina",
		US: "Stati Uniti"
	};

	for (const nationality in nationalities) {
		const nat = document.createElement("option");
		nat.value = nationality;
		nat.textContent = nationalities[nationality];
		filterNat.append(nat);
	}
}

function resetFilters() {
	resultsCount.textContent = 20;
	resultsRange.value = 20;

	for (const item of genderInputs) {
		item.checked = false;
	}
	genderInputs[0].checked = true;
	gender = "";

	filterNat.selectedIndex = 0;
}
