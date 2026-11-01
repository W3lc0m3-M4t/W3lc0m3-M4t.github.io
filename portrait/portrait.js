function setup() {
  createCanvas(600, 600);
  background(157, 178, 255);
  angleMode(DEGREES);
}


function draw() {
  fill(10);
  beginShape(); //hair draw (back) starts
  vertex(110, 600);
  vertex(90, 500);
  vertex(130, 400);
  vertex(360, 400);
  vertex(320, 600);
  endShape(); //hair draw (back) ends
  fill(255, 200, 138); //skin
  beginShape(); //neck draw starts
  vertex(140, 601);
  vertex(300, 601);
  vertex(350, 400);
  vertex(180, 400);
  endShape(); //neck draw ends
  ellipse(340, 340, 400, 420); //head shape
  arc(230, 400, 80, 100, 80, 280) //ear
  fill(30);
  beginShape(); //hair draw (front) starts
  vertex(550, 310);
  vertex(350, 300);
  vertex(270, 330);
  vertex(150, 470);
  vertex(140, 600);
  vertex(90, 500);
  vertex(120, 400);
  vertex(130, 300);
  vertex(130, 200);
  vertex(190, 125);
  vertex(350, 100);
  vertex(450, 130);
  vertex(520, 180);
  endShape(); //hair draw (front) ends
  fill(230);
  ellipse(500, 350, 50, 34); //left eye (our right)
  ellipse(400, 360, 75, 50); //right eye (our left)
  fill(1);
  ellipse(496, 350, 30, 30);
  ellipse(394, 360, 45, 45);
  fill(84, 45, 5); //temporary eye color
  ellipse(496, 350, 27, 27);
  ellipse(394, 360, 40, 40);
  fill(1);
  ellipse(496, 350, 15, 15);
  ellipse(394, 360, 23, 23);
  fill(255)
  ellipse(501, 344, 8, 8);
  ellipse(402, 353, 14, 14);
  fill(255, 200, 138); //begin draw nose
  beginShape();
  vertex(470, 340);
  vertex(490, 455);
  vertex(450, 470);
  endShape(); //end draw nose
  fill(6);
  arc(500, 320, 70, 10, 0, 360); //eyebrow
  arc(400, 320, 80, 12, 0, 360); //other eyebrow
  line(480, 480, 430, 490); //mouth
  
}
