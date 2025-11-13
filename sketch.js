let stars = [];
let numStars = 150; 
var img;

 function preload() {
 img = loadImage("space.jpg");
 }

function setup() {
  createCanvas(500, 500);
  
  for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
  }
}

function draw() {
  background(img); 
  
  
  for (let star of stars) {
    star.update();
    star.show();
  }
}

class Star {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(1, 4);
    this.speedX = random(-0.5, 0.5);
    this.speedY = random(-0.5, 0.5);
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }
  
  show() {
    noStroke();
    fill(255);
    circle(this.x, this.y, this.size);
  }
}
