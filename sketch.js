 function setup() {
  createCanvas(400, 400);
  background(220);
  noStroke();
  fill(150, 100, 200, 200);

  // Draw a circle
  ellipse(100, 100, 80);

  // Draw a rectangle
  rect(200, 70, 120, 60);

  // Draw a square
  rect(50, 250, 80, 80);

  // Draw a hexagon
  drawHexagon(300, 300, 50);
}

function drawHexagon(x, y, radius) {
  beginShape();
  for (let i = 0; i < 6; i++) {
    let angle = TWO_PI / 6 * i;
    let vx = x + radius * cos(angle);
    let vy = y + radius * sin(angle);
    vertex(vx, vy);
  }
  endShape(CLOSE);
}

  