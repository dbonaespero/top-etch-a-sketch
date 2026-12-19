let mainContainer = document.querySelector(".main-container");

// make 16x16 grid as the assignment says
for (let row = 1; row <= 16; row++) {
    let rowContainer = document.createElement("div");
    mainContainer.appendChild(rowContainer);
    rowContainer.classList.add("row-container");
    for (let column = 1; column <= 16; column++) {
	let bar = document.createElement("div");
	rowContainer.appendChild(bar);
	bar.classList.add("bar");
    }
}

function barPaintOver(event) {
    if (event.target.classList.contains("bar")) {
	event.target.style.backgroundColor = "grey";
    }
}

mainContainer.addEventListener("mouseover", barPaintOver);


