var ballx = 300;
var bally = 300;
var ballSize = 50;
var score =0;
var gameState= "L1";
var img;
var img2;
var img3;

function preload() {
// preload() runs once, it may make you wait
//  img = loadImage('cat.jpg');  // cat.jpg needs to be next to this .js file
// you can link to an image on your github account
   img = loadImage('eevee_face.png');
   img2 = loadImage('grassfield.jpg');
   img3 = loadImage('grassfield2.jpg');
}


function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);
} // end setup


function draw() {
  background(img2);
  if (gameState=="L1"){
  levelOne();
  } 
  if (gameState=="L2"){
   levelTwo(); 
  }
  if (gameState=="L3"){
   levelThree(); 
  }
    if (gameState=="youWin"){
   youWin(); 
  }
  
  text(("Score: " + score), width/2, 40);
  

} // end draw


function levelOne(){
  text("Level 1", width/2, height-20);
  var distToBall= dist(ballx, bally, mouseX, mouseY);
  if (distToBall <ballSize/2){
    ballx = random(width);
    bally= random(height);
    score= score +1;
  }
  if(score>5){
// call level 2
 // fill(random(255));
 gameState= "L2";
  }
  
  line(ballx, bally, mouseX, mouseY);
  image(img, ballx-ballSize/2, bally-ballSize/2, ballSize, ballSize);
  
} // end level one

function levelTwo(){
  background(img3);
  text("Level 2", width/2, height-20);
  var distToBall= dist(ballx, bally, mouseX, mouseY);
  if (distToBall <ballSize/2){
    ballx = random(width);
    bally= random(height);
    score= score +1;
  }
  if(score>10){
// lvel 3
   gameState = "L3";

  }
  
//  line(ballx, bally, mouseX, mouseY);
  image(img,ballx-ballSize/2, bally-ballSize/2, ballSize, ballSize);
} // end level two

function levelThree(){
    background(73, 196, 40);
  text("Level 3", width/2, height-20);
  var distToBall= dist(ballx, bally, mouseX, mouseY);
  if (distToBall <ballSize/2){
    ballx = random(width);
    bally= random(height);
    ballSize=ballSize -1;
    score= score +1;
  }
  if(score>49){
// youWin
   gameState = "youWin";
   

  }
  
//  line(ballx, bally, mouseX, mouseY);
//  ellipse(ballx, bally, ballSize, ballSize);
  image(img,ballx-ballSize/2, bally-ballSize/2, ballSize, ballSize);
} // end level thre

function youWin(){
background(img);
  text(("YOU WIN! YAAAAAAYY"), width/2, 60);
}
