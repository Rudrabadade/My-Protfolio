/* =====================================================
   TYPING ANIMATION
===================================================== */

const typingElement =
    document.getElementById("typing");


const words = [

    "Software Developer.",
    "Backend Developer.",
    "AI Enthusiast.",
    "Cybersecurity Explorer.",
    "Problem Solver."

];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typingAnimation() {

    const currentWord =
        words[wordIndex];


    if (!deleting) {

        characterIndex++;

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex
            );


        if (
            characterIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typingAnimation,
                1200
            );

            return;

        }

    }

    else {

        characterIndex--;

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex
            );


        if (characterIndex === 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex ===
                words.length
            ) {

                wordIndex = 0;

            }

        }

    }


    setTimeout(

        typingAnimation,

        deleting ? 40 : 70

    );

}


typingAnimation();



/* =====================================================
   MOBILE MENU
===================================================== */

const menuButton =
    document.getElementById(
        "menuButton"
    );


const navMenu =
    document.getElementById(
        "navMenu"
    );


menuButton.addEventListener(
    "click",
    function () {

        navMenu.classList.toggle(
            "active"
        );

    }
);



/* CLOSE MOBILE MENU
   AFTER CLICKING LINK
*/

const navLinks =
    document.querySelectorAll(
        "#navMenu a"
    );


navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navMenu.classList.remove(
                    "active"
                );

            }
        );

    }
);



/* =====================================================
   DARK / LIGHT MODE
===================================================== */

const themeButton =
    document.getElementById(
        "themeButton"
    );


const savedTheme =
    localStorage.getItem(
        "theme"
    );


if (savedTheme === "light") {

    document.body.classList.add(
        "light"
    );

    themeButton.textContent = "☾";

}


themeButton.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "light"
        );


        const lightMode =
            document.body.classList.contains(
                "light"
            );


        themeButton.textContent =
            lightMode
                ? "☾"
                : "☀";


        localStorage.setItem(
            "theme",
            lightMode
                ? "light"
                : "dark"
        );

    }
);



/* =====================================================
   NAVBAR SCROLL EFFECT
===================================================== */

const navbar =
    document.querySelector(
        ".navbar"
    );


window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 30) {

            navbar.classList.add(
                "scrolled"
            );

        }

        else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);



/* =====================================================
   SCROLL REVEAL
===================================================== */

const observer =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "show"
                        );

                    }

                }
            );

        },

        {
            threshold: 0.15
        }

    );


const animatedElements =
    document.querySelectorAll(
        ".section, .hero-content, .hero-visual"
    );


animatedElements.forEach(
    function (element) {

        observer.observe(
            element
        );

    }
);



/* =====================================================
   BACK TO TOP
===================================================== */

const topButton =
    document.getElementById(
        "topButton"
    );


topButton.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);



/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


window.addEventListener(
    "scroll",
    function () {

        let currentSection = "";


        sections.forEach(
            function (section) {

                const sectionTop =
                    section.offsetTop;

                const sectionHeight =
                    section.offsetHeight;


                if (
                    window.scrollY >=
                    sectionTop - 150
                ) {

                    currentSection =
                        section.getAttribute(
                            "id"
                        );

                }

            }
        );


        navLinks.forEach(
            function (link) {

                link.style.color =
                    "";


                if (
                    link.getAttribute(
                        "href"
                    ) ===
                    "#" + currentSection
                ) {

                    link.style.color =
                        "var(--text)";

                }

            }
        );

    }
);



/* =====================================================
   SIMPLE 3D EFFECT ON CARDS
===================================================== */

const cards =
    document.querySelectorAll(
        ".project-card, .info-card, .skill-box"
    );


cards.forEach(
    function (card) {

        card.addEventListener(
            "mousemove",
            function (event) {

                const rectangle =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rectangle.left;


                const y =
                    event.clientY -
                    rectangle.top;


                const rotateX =
                    ((y /
                        rectangle.height) -
                        0.5) * -5;


                const rotateY =
                    ((x /
                        rectangle.width) -
                        0.5) * 5;


                card.style.transform =

                    `perspective(800px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform =
                    "";

            }
        );

    }
);