//header nav
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        nav.classList.toggle('open');
    });


// TECHNOLOGY DATA
const technologies = [
    {
        title: "LAUNCH VEHICLE",
        description: "A launch vehicle or carrier rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 meters tall, it's quite an awe-inspiring sight on the launch pad!",
        imagePortrait: "../assets/technology/image-launch-vehicle-portrait.jpg",
        imageLandscape: "../assets/technology/image-launch-vehicle-landscape.jpg"
    },
    {
        title: "SPACEPORT",
        description: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to seaport for ships or airport for aircraft. Based in Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
        imagePortrait: "../assets/technology/image-spaceport-portrait.jpg",
        imageLandscape: "../assets/technology/image-spaceport-landscape.jpg"
    },
    {
        title: "SPACE CAPSULE",
        description: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
        imagePortrait: "../assets/technology/image-space-capsule-portrait.jpg",
        imageLandscape: "../assets/technology/image-space-capsule-landscape.jpg"
    }
];


// ELEMENTS
const buttons = document.querySelectorAll(".switch-btn");
const title = document.querySelector(".machine-title");
const description = document.querySelector(".machine-description");
const image = document.querySelector(".responsive-img");
const source = document.querySelector("source");

const elements = [
    title,
    description,
    image
];


// ACTIVE BUTTON STATE
function setActiveButton(index) {
    buttons.forEach(b => b.classList.remove("active"));
    buttons[index].classList.add("active");
}


// UPDATE CONTENT
function updateContent(index) {
    const tech = technologies[index];

    title.textContent = tech.title;
    description.textContent = tech.description;
    image.src = tech.imagePortrait;
    source.srcset = tech.imageLandscape;
}


// SWITCH WITH ANIMATION
buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => {

        // FADE OUT
        elements.forEach(el => {
            el.classList.remove("fade-in");
            el.classList.add("fade-out");
        });

        setTimeout(() => {

            updateContent(index);

            // FORCE REFLOW (fix Chrome glitch)
            void title.offsetWidth;

            // FADE IN
            elements.forEach(el => {
                el.classList.remove("fade-out");
                el.classList.add("fade-in");
            });

        }, 200);

        setActiveButton(index);
    });
});


// INITIAL STATE
setActiveButton(0);
updateContent(0);