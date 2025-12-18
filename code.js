
const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function (button) {
  console.log(button);
  button.addEventListener('click', function (e) {
    console.log(e);
    console.log(e.target);
    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    
  });
});




//Project Overview

//This project is a Background Color Changer built using HTML, CSS, and JavaScript.
//The main goal of the project is to change the background color of the webpage dynamically based on the user’s interaction with different color buttons.

//This project helped me understand how JavaScript interacts with the DOM, how events work, and how to write clean, reusable code for UI interactions.

//Why I Built This Project

//As a beginner-friendly project, this helped me practice:

//DOM selection

//Event handling

//Working with the event object

//Applying styles dynamically using JavaScript

//Writing logic that reacts to user input

//It also gave me confidence in building interactive web applications instead of static pages.