//header nav
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        nav.classList.toggle('open');
    });



document.addEventListener("DOMContentLoaded", () => {

    const crewData = [
        {
            function: "COMMANDER",
            name: "DOUGLAS HURLEY",
            description: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
            image: "../assets/crew/image-douglas-hurley.webp"
        },
        {
            function: "MISSION SPECIALIST",
            name: "MARK SHUTTLEWORTH",
            description: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel space as a space tourist.",
            image: "../assets/crew/image-mark-shuttleworth.webp"
        },
        {
            function: "PILOT",
            name: "VICTOR GLOVER",
            description: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the US.Navy where he pilots an F/A-18. He was a crew member of Expedition 64, and served as a system flight engineer.",
            image: "../assets/crew/image-victor-glover.webp"
        },
        {
            function: "FLIGHT ENGINEER",
            name: "ANOUSHEH ANSARI",
            description: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in Space.",
            image: "../assets/crew/image-anousheh-ansari.webp"
        }
    ];

    const buttons = document.querySelectorAll(".switch-btn");
    const crewFunction = document.querySelector(".crew-function");
    const crewName = document.querySelector(".crew-name");
    const crewDescription = document.querySelector(".crew-description");
    const crewImage = document.querySelector(".crew-image");

    const elements = [
        crewFunction,
        crewName,
        crewDescription,
        crewImage
    ];

    function updateCrew(index) {
        const member = crewData[index];

        // FADE OUT
        elements.forEach(el => {
            el.classList.remove("fade-in");
            el.classList.add("fade-out");
        });

        setTimeout(() => {

            // UPDATE CONTENT
            crewFunction.textContent = member.function;
            crewName.textContent = member.name;
            crewDescription.textContent = member.description;
            crewImage.src = member.image;

            // FORCE REFLOW (fix Chrome animation bug)
            void crewName.offsetWidth;

            // FADE IN
            elements.forEach(el => {
                el.classList.remove("fade-out");
                el.classList.add("fade-in");
            });

        }, 200);

        // ACTIVE STATE
        buttons.forEach(btn => btn.classList.remove("active"));
        buttons[index].classList.add("active");
    }

    // CLICK EVENTS
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            updateCrew(index);
        });
    });

    // DEFAULT SELECTION
    updateCrew(0);

});