// make 16x16 grid as the assignment says
/* for (let row = 1; row <= 16; row++) {
    let rowContainer = document.createElement("div");
    mainContainer.appendChild(rowContainer);
    rowContainer.classList.add("row-container");
    for (let column = 1; column <= 16; column++) {
	let bar = document.createElement("div");
	rowContainer.appendChild(bar);
	bar.classList.add("bar");
    }
} */

function fillMainContainer(size) {
    for (let row = 1; row <= size; row++) {
	let rowContainer = document.createElement("div");
	mainContainer.appendChild(rowContainer);
	rowContainer.classList.add("row-container");
	for (let column = 1; column <= size; column++) {
	    let bar = document.createElement("div");
	    rowContainer.appendChild(bar);
	    bar.classList.add("bar");
	}
    }
}

function barPaintOver(event) {
    if (event.target.classList.contains("bar")) {
	event.target.style.backgroundColor = "grey";
    }
}

function addPaintingAbility() {
    mainContainer.addEventListener("mouseover", barPaintOver);
}

function resizeMainContainer(event) {
    let size = Number(prompt("Enter the size of the new grid. Max size is 100"));
    if (!size || size < 0) {
	alert("You have entered a bullshit!");
	return;
    }
    if (size > 100) { size = 100; }
    mainContainer.remove();
    mainContainer = document.createElement("div");
    mainContainer.classList.add("main-container");
    fillMainContainer(size);
    let body = document.querySelector("body");
    body.appendChild(mainContainer);
    addPaintingAbility();
}

// global actions
// default init state, as the assignment says
let mainContainer = document.querySelector(".main-container");
fillMainContainer(16);
addPaintingAbility();

let chSizeBtn = document.querySelector(".change-size-btn");
chSizeBtn.addEventListener("click", resizeMainContainer);
