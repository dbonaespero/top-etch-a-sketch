function incOpacity(elem) {
    let elemStyle = elem.getAttribute("style");
    let currentOpacity = Number.parseFloat(elemStyle.substring(
	(elemStyle.search("opacity: ") + "opacity: ".length),
	(elemStyle.search("opacity: ") + "opacity: ".length + 3)
    ));
    if (currentOpacity <= 1.0) {
	elem.style.opacity = `${currentOpacity + 0.1}`;
    }
}

function randRGB() {
    return Math.floor(Math.random() * 256);
}

function fillMainContainer(size) {
    for (let row = 1; row <= size; row++) {
	let rowContainer = document.createElement("div");
	mainContainer.appendChild(rowContainer);
	rowContainer.classList.add("row-container");
	for (let column = 1; column <= size; column++) {
	    let bar = document.createElement("div");
	    rowContainer.appendChild(bar);
	    bar.classList.add("bar");
	    bar.style.opacity = "0";
	}
    }
}

function barPaintOver(event) {
    if (event.target.classList.contains("bar")) {
	incOpacity(event.target);
	event.target.style.backgroundColor = `rgb(${randRGB()} ${randRGB()} ${randRGB()})`;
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
