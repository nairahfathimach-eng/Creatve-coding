//Heart Pattern Field System
//Explores procedural patterns,layered animation
//Colour systems,and generative visual variation

//inspiration
//Generative art systems and abstract motion graphics
let mode = 1;
let time = 0;

// canvas setup
function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
}

// main draw loop
function draw() {
  background(10, 12, 20, 40);
  time += 0.01;

  renderCurrentMode();
  drawInterface();
}

// switch between experiments
function keyPressed() {
  if (key === "1") mode = 1;
  if (key === "2") mode = 2;
  if (key === "3") mode = 3;
}

/* COLOR FIELD */
function getColor(x, y, offset) {
  let r = 120 + 100 * sin(x * 0.2 + offset);
  let g = 120 + 100 * sin(y * 0.2 + offset + 2);
  let b = 120 + 100 * sin((x + y) * 0.1 + offset + 4);

  return color(r, g, b, 180);
}

/*Mode Handler */
function renderCurrentMode() {
  if (mode === 1) drawGridPattern();
  if (mode === 2) drawLayeredPattern();
  if (mode === 3) drawMosaicBreak();
}

/*Heart shape*/
function drawHeart(x, y, size) {
  push();
  translate(x, y);
  scale(size / 20);

  noStroke();

  beginShape();
  vertex(0, -5);
  bezierVertex(5, -10, 10, -5, 0, 5);
  bezierVertex(-10, -5, -5, -10, 0, -5);
  endShape(CLOSE);

  pop();
}

/* Mode-1 Grid field*/
function drawGridPattern() {
  let cellSize = 40;

  for (let x = 0; x < width; x += cellSize) {
    for (let y = 0; y < height; y += cellSize) {

      let c = getColor(x, y, time);

      fill(c);
      drawHeart(x, y, cellSize * 0.8);

      // highlight
      fill(255, 80);
      drawHeart(x + 5, y + 5, cellSize * 0.25);
    }
  }
}

/*Mode-2 Layered shift */
function drawLayeredPattern() {
  let cellSize = 45;

  for (let layer = 0; layer < 3; layer++) {

    for (let x = 0; x < width; x += cellSize) {
      for (let y = 0; y < height; y += cellSize) {

        let offset = time * (layer + 1) * 0.3;

        let c = getColor(x + layer * 10, y + layer * 10, offset);

        let shiftX = sin(time + y * 0.01 + layer) * 10;
        let shiftY = cos(time + x * 0.01 + layer) * 10;

        fill(c);
        drawHeart(x + shiftX, y + shiftY, cellSize * 0.6);
      }
    }
  }
}

/*Mode-3 Mosaic break*/
function drawMosaicBreak() {
  let cellSize = random(25, 50);

  for (let x = 0; x < width; x += cellSize) {
    for (let y = 0; y < height; y += cellSize) {

      let n = noise(x * 0.01, y * 0.01, time);

      let c = getColor(x, y, time + n);

      let offsetX = random(-6, 6);
      let offsetY = random(-6, 6);

      fill(c);
      drawHeart(x + offsetX, y + offsetY, cellSize * n * 0.8);

      // soft overlay
      fill(255, 25);
      drawHeart(x, y, cellSize * 0.2);
    }
  }
}

/* UI */
function drawInterface() {
  noStroke();
  fill(230, 240, 255, 140);
  textSize(12);

  text("heart pattern field system", 20, 30);
  text("1 grid | 2 layered shift | 3 mosaic break", 20, 50);
}