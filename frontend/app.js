// app.js

const imagePaths = [
  'images/angel.jpeg',
  'images/1752414722163.jpg',
  'images/1752414722144.jpg',
  'images/1752414722128.jpg',
  'images/1752414722109.jpeg',
  'images/1752414722096.jpeg',
  'images/1752414722066.jpeg',
  'images/1752414722031.jpeg',
  'images/1752414722018.jpeg'
];

let index = 0;

window.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById('slider-image');

  setInterval(() => {
    index = (index + 1) % imagePaths.length;
    slider.style.opacity = 0;

    setTimeout(() => {
      slider.src = imagePaths[index];
      slider.style.opacity = 1;
    }, 500);
  }, 4000);
});


