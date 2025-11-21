const canvas = document.getElementById("generatorCanvas");
const ctx = canvas.getContext("2d");
const nameInput = document.querySelector(".label-input");
const generateButton = document.querySelector(".generate-btn");

function drawLine(y) {
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(canvas.width, y);
  ctx.stroke();
}

function canvasStyles() {
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 4;
}

function renderLabel(name = "") {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvasStyles();
  const topLine = canvas.height / 1.1;
  const bottomLine = canvas.height / 1.3;
  drawLine(topLine);
  drawLine(bottomLine);

  if (name) {
    ctx.fillStyle = "#000";
    ctx.font = "24px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const labelX = 21;
    ctx.fillText(name, labelX, (topLine + bottomLine) / 2);
  }
}

renderLabel(); //clears the canvas on load

if (generateButton && nameInput) {
  generateButton.addEventListener("click", () => {
    renderLabel(nameInput.value.trim());
  });
}
