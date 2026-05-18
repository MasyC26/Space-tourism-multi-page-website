// HEADER NAV (mobile menu toggle)
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    nav.classList.toggle('open');
});


// PLANET DATA
const destinations = {
    MOON: {
        image: "../assets/destination/image-moon.webp",
        title: "MOON",
        description:
            "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
        distance: "384,400 KM",
        travel: "3 DAYS",
    },

    MARS: {
        image: "../assets/destination/image-mars.webp",
        title: "MARS",
        description:
            "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It's two and a half times of Everest!",
        distance: "225 MIL. KM",
        travel: "9 MONTHS",
    },

    EUROPA: {
        image: "../assets/destination/image-europa.webp",
        title: "EUROPA",
        description:
            "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
        distance: "628 MIL. KM",
        travel: "3 YEARS",
    },

    TITAN: {
        image: "../assets/destination/image-titan.webp",
        title: "TITAN",
        description:
            "The only moon known to have a dense atmosphere other than Earth. Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the rings of Saturn.",
        distance: "1.6 BIL. KM",
        travel: "7 YEARS",
    },
};


// ELEMENTS
const buttons = document.querySelectorAll(".planet-button");
const planetImage = document.querySelector(".planet-image");
const planetTitle = document.querySelector(".planet-title");
const planetDescription = document.querySelector(".planet-description");
const distance = document.querySelectorAll(".distance p")[0];
const travelTime = document.querySelectorAll(".distance p")[1];

const elements = [
    planetImage,
    planetTitle,
    planetDescription,
    distance,
    travelTime
];


// SWITCH ANIMATION
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const planetName = button.textContent.trim();
        const data = destinations[planetName];

        // FADE OUT
        elements.forEach(el => {
            el.classList.remove("fade-in");
            el.classList.add("fade-out");
        });

        setTimeout(() => {

            // UPDATE CONTENT
            planetImage.src = data.image;
            planetTitle.textContent = data.title;
            planetDescription.textContent = data.description;
            distance.textContent = data.distance;
            travelTime.textContent = data.travel;

            // FORCE REFLOW
            void planetTitle.offsetWidth;

            // FADE IN
            elements.forEach(el => {
                el.classList.remove("fade-out");
                el.classList.add("fade-in");
            });

        }, 200);

        // ACTIVE BUTTON STATE
        buttons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
    });
});