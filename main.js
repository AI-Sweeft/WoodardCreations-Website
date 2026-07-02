//-Navbar (Mobile)--------------------------------------------
const menuBtn = document.querySelector(".hamburger");
const dropdown = document.getElementById("dropdownMenu");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    dropdown.classList.toggle("show");
});
const emailText = "Woodardcreations@Outlook.com";

document.getElementById("emailBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(emailText);

    const msg = document.getElementById("copiedMessage");

    msg.textContent = "Copied!";
    msg.style.opacity = "1";

    setTimeout(() => {
        msg.style.opacity = "0";
    }, 1500);
});
document.addEventListener("click", (e) => {
    if (
        !dropdown.contains(e.target) &&
        e.target !== menuBtn
    ) {
        dropdown.classList.remove("show");
        menuBtn.classList.remove("active");
    }
});


//-Email copy--------------------------------------------------
const originalEmail = "Woodardcreations@Outlook.com";

function copyEmail() {
    const email = document.getElementById("email");

    navigator.clipboard.writeText(originalEmail);

    email.style.opacity = "0";

    setTimeout(() => {
        email.textContent = "Copied!";
        email.style.opacity = "1";
    }, 300);

    setTimeout(() => {
        email.style.opacity = "0";

        setTimeout(() => {
            email.textContent = originalEmail;
            email.style.opacity = "1";
        }, 300);
    }, 1500);
}

//-Transitions---------------------------------------------------
window.addEventListener("load", () => {
    document.querySelector(".banner_image")?.classList.add("show");

    document.querySelectorAll(
        ".about_ltext, .about_rtext, .bold, .about_lbold, .about_rbold, .about_limage, .about_rimage, .portfolio_images, .port_link"
    ).forEach((element, index) => {

        console.log("Found:", index, element.className);

        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight) {
            console.log("Showing immediately:", index, element.className);
            element.classList.add("show");
        } else {
            console.log("Observing:", index, element.className);
            observer.observe(element);
        }
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            console.log("Scrolled into view:", entry.target.className);

            entry.target.classList.add("fast");
            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0
});

const sections = document.querySelectorAll(".theme-light, .theme-dark");

const themeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.body.classList.remove("theme-light", "theme-dark");
            document.body.classList.add(entry.target.classList.contains("theme-dark") ? "theme-dark" : "theme-light");
        }
    });
}, {
    threshold: 0.4
});

sections.forEach(sec => themeObserver.observe(sec));

//-Image Slider--------------------------------------------------
document.querySelectorAll(".img_slider").forEach(slider => {

    const slides = slider.querySelectorAll(".slide");
    const prev = slider.querySelector(".slider_prev");
    const next = slider.querySelector(".slider_next");

    let current = 0;

    function updateSlider() {

        slides.forEach(slide => {
            slide.classList.remove("active", "prev", "next");
        });

        slides[current].classList.add("active");

        slides[(current - 1 + slides.length) % slides.length]
            .classList.add("prev");

        slides[(current + 1) % slides.length]
            .classList.add("next");
    }

    next.addEventListener("click", () => {
        current = (current + 1) % slides.length;
        updateSlider();
    });

    prev.addEventListener("click", () => {
        current = (current - 1 + slides.length) % slides.length;
        updateSlider();
    });

    updateSlider();

});

updateSlider();