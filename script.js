let images = [
  "url('image/images.jpg')",
  "url('image/imagesss.jpg')",
  "url('image/imagessss.jpg')",
  "url('image/bg3.jpg')"
];

let index = 0;

let slide = document.querySelector(".slide");
let prev = document.getElementById("prevBtn");
let next = document.getElementById("nextBtn");

next.addEventListener("click", function() {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  slide.style.backgroundImage = images[index];
});

prev.addEventListener("click", function() {
  index--;

  if (index < 0) {
    index = images.length - 1;
  }

  slide.style.backgroundImage = images[index];
});

let skillCards = document.querySelectorAll(".skill-card");

for (let i = 0; i < skillCards.length; i++) {
  skillCards[i].addEventListener("click", function() {
    this.classList.toggle("active-skill");
  });
}