window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 50);
});

function toggleMenu(){
  document.getElementById("nav-menu").classList.toggle("active");
}

function toggleMenu() {
  document.getElementById("nav-menu").classList.toggle("active");

  // overlay show/hide
  let overlay = document.getElementById("overlay");
  overlay.style.display = overlay.style.display === "block" ? "none" : "block";
}

function closeMenu() {
  document.getElementById("nav-menu").classList.remove("active");
  document.getElementById("overlay").style.display = "none";
}





const hiddenElements = document.querySelectorAll(
`
.hidden,
.hidden-left,
.hidden-right,
.hidden-zoom
`
);

const observer = new IntersectionObserver(

(entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      /* NORMAL */

      if(
      entry.target.classList.contains("hidden")
      ){

        entry.target.classList.add("show");

      }

      /* LEFT */

      if(
      entry.target.classList.contains("hidden-left")
      ){

        entry.target.classList.add("show-left");

      }

      /* RIGHT */

      if(
      entry.target.classList.contains("hidden-right")
      ){

        entry.target.classList.add("show-right");

      }

      /* ZOOM */

      if(
      entry.target.classList.contains("hidden-zoom")
      ){

        entry.target.classList.add("show-zoom");

      }

      /* RUN ONLY ONE TIME */

      observer.unobserve(entry.target);

    }

  });

},

{
  threshold:0.15
}

);

/* ================= OBSERVE ELEMENTS ================= */

hiddenElements.forEach((el) => {

  observer.observe(el);

});

/* ================= ACTIVE NAV LINK ================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop =
    section.offsetTop - 120;

    const sectionHeight =
    section.clientHeight;

    if(
    pageYOffset >= sectionTop
    ){

      current =
      section.getAttribute("id");

    }

  });

  navItems.forEach((a) => {

    a.classList.remove("active");

    if(
    a.getAttribute("href").includes(current)
    ){

      a.classList.add("active");

    }

  });

});

/* ================= GALLERY IMAGE EFFECT ================= */

const galleryImages =
document.querySelectorAll(".gallery img");

galleryImages.forEach((img) => {

  img.addEventListener("mouseenter", () => {

    img.style.transform =
    "scale(1.07) rotate(1deg)";

  });

  img.addEventListener("mouseleave", () => {

    img.style.transform =
    "scale(1) rotate(0deg)";

  });

});

/* ================= BUTTON RIPPLE EFFECT ================= */

const buttons =
document.querySelectorAll(".btn");

buttons.forEach((btn) => {

  btn.addEventListener("click", function(e){

    let x =
    e.clientX - e.target.offsetLeft;

    let y =
    e.clientY - e.target.offsetTop;

    let ripple =
    document.createElement("span");

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => {

      ripple.remove();

    }, 600);

  });

});