let roastRadio;
let generateBtn, clearBtn;
let ring = null;
let generating = false;
let roastColor;
let startTime = 0;

function setup() {
  let cnv = createCanvas(300, 450);
  cnv.style("border", "4px solid #000");
  stroke(0);
  strokeWeight(4);
  noFill();
  rect(0, 0, width, height);

  textSize(16);
  //input for name
  nameInput = createInput();
  createP("Select variation name:");

  createP("Select Your Coffee Roast:");

  // Create radio buttons
  roastRadio = createRadio();
  roastRadio.option("Light Roast");
  roastRadio.option("Medium Roast");
  roastRadio.option("Dark Roast");
  roastRadio.selected("Medium Roast");

  // Buttons
  generateBtn = createButton("Generate");
  generateBtn.mousePressed(startSmoke);

  clearBtn = createButton("Clear");
  clearBtn.mousePressed(clearCanvas);
}

function draw() {
  if (generating && ring) {
    // Stop after 5 seconds
    if (millis() - startTime > 5000) {
      // 5000 milliseconds = 5 seconds
      noLoop(); // stop the draw loop
      generating = false;
      return;
    }

    background(255, 5); // slight fade for trail effect
    ring.update();
    ring.display();
  } else if (!generating) {
    background(255);
    fill(60);
    //text('Choose a roast and click Generate', width / 2, height / 2);
  }
}

// --- SmokeRing class ---
class SmokeRing {
  constructor(x, y, baseRadius, col) {
    this.x = x;
    this.y = y;
    this.baseRadius = baseRadius;
    this.col = col;
    this.zoff = random(1200);
    this.noiseScale = 3;
  }

  update() {
    this.zoff += 0.01;
  }

  display() {
    push();
    translate(this.x, this.y);
    stroke(this.col);
    strokeWeight(3);
    noFill();
    beginShape();
    for (let a = 0; a < TWO_PI; a += 0.05) {
      let xoff = map(cos(a), -1, 1, 0, this.noiseScale);
      let yoff = map(sin(a), -1, 1, 0, this.noiseScale);
      let r =
        this.baseRadius + map(noise(xoff, yoff, this.zoff), 0, 1, -10, 10);
      vertex(r * cos(a), r * sin(a));
    }
    endShape(CLOSE);
    pop();
  }
}

function startSmoke() {
  generating = true;
  loop(); // ensure animation runs
  startTime = millis(); // record current time

  let selected = roastRadio.value();
  if (selected === "Light Roast") {
    roastColor = color(235, 210, 160, 90);
  } else if (selected === "Medium Roast") {
    roastColor = color(150, 90, 40, 120);
  } else {
    roastColor = color(70, 40, 20, 160);
  }

  ring = new SmokeRing(width / 2, height / 2, 80, roastColor);
}

function clearCanvas() {
  generating = false;
  ring = null;
  background(255);
  noLoop();
}
