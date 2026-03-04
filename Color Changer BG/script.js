// Select all color buttons having class "button"
const btns = document.querySelectorAll(".button");

// Select the body element whose background color will be changed
const bgColor = document.querySelector("body");

// Select all elements whose text color needs to be changed dynamically
const text = document.querySelectorAll(".textWhiteColor");

// 1️⃣ First Event Listener Block
// Purpose: When any button is clicked, check its id and set the body background color accordingly.

btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.id === "red") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "green") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "blue") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "yellow") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "orange") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "cyan") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "lime") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "brown") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "pink") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "purple") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "gray") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "teal") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "white") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "navy") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "gold") {
      bgColor.style.backgroundColor = e.target.id;
    } else if (e.target.id === "black") {
      bgColor.style.backgroundColor = e.target.id;
    } else {
      bgColor.style.backgroundColor = "white";
    }
  });
});

// 2️⃣ Second Event Listener Block
// Purpose: When button is clicked:
// - Change background color
// - Make all text elements white
// Note: This block duplicates some logic from above.

btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.id === btn.id) {
      bgColor.style.backgroundColor = e.target.id;
      text.forEach((c) => {
        c.style.color = "white";
      });
    } else {
      backgroundColor.style.backgroundColor = "white";
    }
  });
});

// 3️⃣ Third Event Listener Block
// Purpose: Improve previous logic:
// - Change background color
// - If background is white → text becomes black
// - Otherwise → text becomes white

btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (e.target.id === btn.id) {
      bgColor.style.backgroundColor = e.target.id;
      text.forEach((c) => {
        if (e.target.id === "white") {
          c.style.color = "black";
        } else {
          c.style.color = "white";
        }
      });
    } else {
      backgroundColor.style.backgroundColor = "white";
    }
  });
});

/*
==========================================================
📘 Developer Note:

This program contains multiple event listener blocks 
written intentionally for learning purposes.

If you are a new programmer, it is recommended to:

1. Run each event listener block one by one.
2. Comment out the other blocks while testing.
3. Observe how the background and text color logic changes.
4. Understand how event handling and conditional logic works.

This step-by-step execution will help you build
strong logical thinking and better understand
DOM manipulation in JavaScript.
==========================================================
*/
