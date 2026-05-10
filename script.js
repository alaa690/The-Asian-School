// Contact form message
var form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Your message has been sent successfully!");

    form.reset();
  });
}


// Gallery lightbox
function openLightbox(imageSrc) {
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");

  lightbox.style.display = "flex";
  lightboxImg.src = imageSrc;
}

function closeLightbox() {
  var lightbox = document.getElementById("lightbox");

  lightbox.style.display = "none";
}


// Close lightbox when clicking outside the image
var lightbox = document.getElementById("lightbox");

if (lightbox) {
  lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}


// Welcome message on Home page
var pageTitle = document.querySelector(".hero-text h1");

if (pageTitle) {
  console.log("Welcome to The Asian School website redesign.");
}

function toggleText() {
  var text = document.getElementById("extra-text");
  var btn = document.getElementById("toggle-btn");

  if (text.style.display === "none" || text.style.display === "") {
    text.style.display = "block";
    
    btn.innerText = "Show Less";
  } else {
    text.style.display = "none";
    btn.innerText = "Show More";
  }
}