const grid = document.getElementById("grid");
const colors = generateRandomColors(6);
console.log(colors);

const boxes = [];
let selectedBoxes = [];

function getRandomColor() {
  const r = Math.trunc(Math.random() * 256); // Random integer between 0 and 255 for Red
  const g = Math.trunc(Math.random() * 256); // Random integer between 0 and 255 for Green
  const b = Math.trunc(Math.random() * 256); // Random integer between 0 and 255 for Blue
  return `rgb(${r}, ${g}, ${b})`;
}

function generateRandomColors(count) {
  const colorArray = [];
  for (let i = 0; i < count; i++) {
    const color = getRandomColor();
    colorArray.push(color,color);
  }
  return shuffle(colorArray);
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createGrid() {
  for (let i = 0; i < 12; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    box.dataset.index = i;
    box.addEventListener("click", handleBoxClick);
    grid.appendChild(box);
    boxes.push(box);
  }
}

function handleBoxClick(event) {
  const box = event.target;
  const boxIndex = box.dataset.index;

  if (box.classList.contains("disabled") || selectedBoxes.length === 2) {
    return;
  }

  box.style.backgroundColor = colors[boxIndex];

  selectedBoxes.push({ box, boxIndex });

  if (selectedBoxes.length === 2) {
    setTimeout(() => {
      const [first, second] = selectedBoxes;
      if (colors[first.boxIndex] === colors[second.boxIndex]) {
        first.box.classList.add("disabled");
        second.box.classList.add("disabled");
      } else {
        first.box.style.backgroundColor = "white";
        second.box.style.backgroundColor = "white";
      }
      selectedBoxes = [];
    }, 1000);
  }
}

createGrid();
