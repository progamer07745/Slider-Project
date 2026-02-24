let sliderItems = Array.from(document.querySelectorAll(".slider-container img"));

// Get number of the slider items

let sliderItemsNumber = sliderItems.length;

// Set Current Slide

let currentSlide = 1;

// Slide number element

let slideNumberElement = document.getElementById("slider-number");

// Previous and Next

const previous = document.getElementById("prev");
const next = document.getElementById("next");


// handle click

next.onclick = nextButton;
prev.onclick = prevButton;


// create the main ul

let paginationElement = document.createElement("ul");

paginationElement.setAttribute("id", "pagination-ul");

// Create li based on slider numbers

for (let i = 1; i <= sliderItemsNumber; i++) {

    // create li element
    let paginationItem = document.createElement("li");

    // set custom attribute
    paginationItem.setAttribute("data-index", i);

    // write the content of the li
    paginationItem.appendChild(document.createTextNode(i));

    // Append items to the main ul
    paginationElement.appendChild(paginationItem);
}

document.getElementById("Indicators").appendChild(paginationElement)


let paginationfinalUL = document.getElementById("pagination-ul");

let paginationsBullets = Array.from(document.querySelectorAll("#pagination-ul li"));

// loop through li items 

for (let i = 0; i < paginationsBullets.length; i++) {

    paginationsBullets[i].onclick = function () {
        currentSlide = parseInt(this.getAttribute("data-index"));
        checker();
    }
}

// function to remove the active class from images and pagination bullets
function removeActive() {
    // loop on images
    sliderItems.forEach((img) => img.classList.remove("active"));

    // loop on bullets
    paginationsBullets.forEach((li) => li.classList.remove("active"))
}

// call the checker function
checker()

function nextButton() {
    console.log("next");
    if (currentSlide < sliderItemsNumber) {
        currentSlide++;
        checker();
    }

}

function prevButton() {
    console.log("prev");
    if (currentSlide > 1) {
        currentSlide--;
        checker();
    }
}

// Checker function

function checker() {
    // Set the slide number
    slideNumberElement.textContent = `Slider #${currentSlide} of ${sliderItemsNumber}`;

    removeActive();

    // add class active to image
    sliderItems[currentSlide - 1].classList.add("active");

    // add class active to the li

    paginationfinalUL.children[currentSlide - 1].classList.add("active");

    // check if the current Slide is the last
    if (currentSlide == sliderItemsNumber) {
        next.classList.add("disabled");
    } else {
        next.classList.remove("disabled");
    }

    // check if the current Slide is the first
    if (currentSlide == 1) {
        prev.classList.add("disabled");
    } else {
        prev.classList.remove("disabled");
    }
}