//Heart bloom garden
//Experiment//generative and autonomous design
let blooms = [];
let petals = [];
let palette;

function setup() {

  createCanvas(500, 500);

  pixelDensity(2);
  angleMode(RADIANS);

  palette = [
    color("#fff8f5"),
    color("#ff8aa1"),
    color("#ea4f70"),
    color("#9d5cff"),
    color("#ffc06a"),
    color("#241f2a")
  ];

  background(palette[0]);

  // flower amount
  let total = floor(random(6, 11));

  for (let i = 0; i < total; i++) {

    blooms.push(
      new HeartBloom(
        random(width * 0.1, width * 0.9),
        random(height * 0.15, height * 0.85),
        i
      )
    );
  }

  // main flower
  blooms[0].size = 140;
  blooms[0].pos.x = width * 0.5;
  blooms[0].pos.y = height * 0.62;

  // floating petals
  for (let i = 0; i < 240; i++) {

    petals.push({
      x: random(width),
      y: random(height),
      r: random(1, 4),
      drift: random(0.2, 1),
      phase: random(TWO_PI),
      c: random([1, 2, 3, 4])
    });
  }
}

function draw() {

  // soft atmosphere fade
  noStroke();
  fill(255, 248, 245, 10);
  rect(0, 0, width, height);

  drawPetalField();

  for (let b of blooms) {
    b.update();
    b.display();
  }
}

/* Floating Petals */

function drawPetalField() {

  for (let p of petals) {

    p.y -= p.drift * 0.25;

    p.x += sin(frameCount * 0.004 + p.phase) * 0.22;

    if (p.y < -20) {
      p.y = height + 20;
      p.x = random(width);
    }

    let c = palette[p.c];

    noStroke();

    fill(
      red(c),
      green(c),
      blue(c),
      22
    );

    push();

    translate(p.x, p.y);

    rotate(
      sin(frameCount * 0.004 + p.phase) * 0.3
    );

    ellipse(0, 0, p.r * 2.4, p.r);

    pop();
  }
}

/* Flower */

class HeartBloom {

  constructor(x, y, id) {

    this.pos = createVector(x, y);

    this.id = id;

    this.size = random(30, 90);

    this.open = random(0, 0.2);

    this.grow = random(0.003, 0.01);

    this.rotation = random(TWO_PI);

    this.spin = random(-0.002, 0.002);

    this.wave = random(1000);

    this.stem = random(20, 80);

    this.colorA = random([1, 2, 3]);

    this.colorB = random([2, 3, 4]);

    this.layers = floor(random(4, 7));
  }

  update() {

    this.open = min(1, this.open + this.grow);

    this.rotation += this.spin;
  }

  display() {

    push();

    translate(this.pos.x, this.pos.y);

    // gentle movement
    let sway =
      sin(frameCount * 0.004 + this.id) * 8;

    translate(
      sway * 0.2,
      sway * 0.1
    );

    drawStem(this.stem);

    translate(0, -this.stem);

    rotate(this.rotation);

    let bloomScale =
      easeOut(this.open);

    let finalSize =
      this.size * bloomScale;

    for (let layer = this.layers; layer > 0; layer--) {

      let s =
        finalSize * (layer / this.layers);

      let alpha =
        map(layer, 1, this.layers, 18, 120);

      let c = palette[this.colorA];

      fill(
        red(c) + random(-8, 8),
        green(c) + random(-8, 8),
        blue(c) + random(-8, 8),
        alpha
      );

      stroke(30, 15, 20, alpha * 0.28);

      strokeWeight(1);

      beginShape();

      for (let a = 0; a <= TWO_PI; a += 0.04) {

        let hx = heartX(a);

        let hy = heartY(a);

        let n = noise(
          cos(a) + this.wave,
          sin(a) + this.wave,
          frameCount * 0.002
        );

        let distortion =
          map(n, 0, 1, 0.9, 1.12);

        let x =
          hx * s * distortion;

        let y =
          -hy * s * distortion;

        vertex(
          x + random(-0.4, 0.4),
          y + random(-0.4, 0.4)
        );
      }

      endShape(CLOSE);

      // highlight
      noStroke();

      fill(255, 255, 255, alpha * 0.08);

      ellipse(
        -s * 0.15,
        -s * 0.1,
        s * 0.4,
        s * 0.22
      );
    }

    drawCenter(finalSize, this.colorB);

    pop();
  }
}

/* Stem */

function drawStem(len) {

  noFill();

  stroke(90, 150, 100, 120);

  strokeWeight(2.5);

  beginShape();

  vertex(0, 0);

  bezierVertex(
    20,
    len * 0.3,

    -20,
    len * 0.7,

    0,
    len
  );

  endShape();
}

/* Flower Center */

function drawCenter(size, cIndex) {

  let c = palette[cIndex];

  noStroke();

  fill(
    red(c),
    green(c),
    blue(c),
    220
  );

  circle(
    0,
    0,
    max(10, size * 0.16)
  );

  fill(30, 20, 25, 80);

  for (let i = 0; i < 12; i++) {

    let a = random(TWO_PI);

    let d = random(size * 0.05);

    circle(
      cos(a) * d,
      sin(a) * d,
      random(1, 2)
    );
  }
}

/* Heart Shape */

function heartX(t) {
  return 16 * pow(sin(t), 3) / 18;
}

function heartY(t) {

  return (
    13 * cos(t) -
    5 * cos(2 * t) -
    2 * cos(3 * t) -
    cos(4 * t)
  ) / 18;
}

/* Bloom Animation */

function easeOut(t) {
  return 1 - pow(1 - t, 3);
}