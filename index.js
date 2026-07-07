
// Mobile Menu........


const menu = document.getElementById("menu");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("active");
});


// Close Menu on Link Click........


document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});


// Typing Animation


const text = "Frontend Developer";

let index = 0;

function typeText() {

    const typing = document.querySelector(".typing");

    if(index < text.length){

        typing.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText,120);

    }else{

        setTimeout(() => {

            typing.innerHTML="";

            index=0;

            typeText();

        },2000);

    }

}

window.onload = typeText;


// Scroll Reveal Animation


const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{

    threshold:0.2

});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("fade-up");

    observer.observe(section);

});


// Active Navbar.....

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop-150;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});