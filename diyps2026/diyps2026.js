var img;
var img2;
var img3;
var img4;
var initials ='mn'; // your initials
var choice = '1'; // starting choice, so it is not empty
var screenbg = 250; // off white background
var lastscreenshot=61; // last screenshot never taken

function preload() {
// preload() runs once, it may make you wait
//  img = loadImage('cat.jpg');  // cat.jpg needs to be next to this .js file
// you can link to an image on your github account
  //img = loadImage('https://dma-git.github.io/images/74.png'); nbot using this
  img = loadImage('eevee_face.png');
  img2 = loadImage('eevee_tail.png');
  img3 = loadImage('eevee_tail_other.png');
  img4 = loadImage('eevee_full.png');
}

function setup() {
createCanvas(600, 600);  // canvas size
background(screenbg);   // use our background screen color

}

function draw() {
  if (keyIsPressed) {
    choice = key; // set choice to the key that was pressed
    clear_print(); // check to see if it is clear screen or save image
  }
  if (mouseIsPressed){
    newkeyChoice(choice);  // if the mouse is pressed call newkeyChoice
  }
}

function newkeyChoice(toolChoice) { //toolchoice is the key that was pressed
  // the key mapping if statements that you can change to do anything you want.
  // just make sure each key option has the a stroke or fill and then what type of 
  // graphic function

 if (toolChoice == '1' ) {  // Black outline tool
   
    strokeWeight(2);
    stroke(0);
    line(mouseX, mouseY, pmouseX, pmouseY);
    
  } else if (toolChoice == '2') { // Eevee fur color paint 1

    strokeWeight(20);
    stroke(196, 144, 93);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
    
  } else if (toolChoice == 'q' || toolChoice == 'Q') { // Eevee fur color paint 1, smaller stroke
    
    strokeWeight(5);
    stroke(196, 144, 93);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
    
   else if (toolChoice == '3') { // Eevee fur color paint 2

    strokeWeight(20);
    stroke(242, 221, 181);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
    
   } else if (toolChoice == 'w' || toolChoice == 'W') { // Eevee fur color paint 2, smaller stroke
    
    strokeWeight(5);
    stroke(242, 221, 181);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
    
   else if (toolChoice == '4') { // Eevee Face Stamp Size Small

    image(img, mouseX-25, mouseY-25, 50, 50);
    
  } else if (key == '5') { // Eevee Face Stamp Size Medium
    
    image(img, mouseX-50, mouseY-50, 100, 100);
 
  } else if (toolChoice == '6') { // Eevee Face Stamp Size Large

    image(img, mouseX-100, mouseY-100, 200, 200);
    
  } else if (toolChoice == '7') { // Eevee Tail Stamp Size Small Lean Right

    image(img2, mouseX-25, mouseY-25, 50, 50);
    
  } else if (toolChoice == '8') { // Eevee Tail Stamp Size Small Lean Left

    image(img3, mouseX-25, mouseY-25, 50, 50);
    
  } else if (toolChoice == '9') { // Eevee Tail Stamp Size Medium Lean Right

    image(img2, mouseX-50, mouseY-50, 100, 100);
    
  } else if (toolChoice == '0') { // Eevee Tail Stamp Size Medium Lean Left
    
    image(img3, mouseX-50, mouseY-50, 100, 100);
    
  } else if (toolChoice == 'g' || toolChoice == 'G') { // Eevee full png stamp
    
    image(img4, mouseX-125, mouseY-125, 250, 250);
    
  }
  else if (toolChoice == 'e' || toolChoice == 'E') { // Change background to Sky Blue
    
    fill(112, 217, 255);
    rect(0,0,600,600);
  }
  else if (toolChoice == 'r' || toolChoice == 'R') { // Change background to Night Sky
    
    strokeWeight(0);
    fill(0, 62, 84);
    rect(0,0,600,600);
  }
  else if (toolChoice == 't' || toolChoice == 'T') { // Change background to Evening Orange
    
    strokeWeight(0);
    fill(255, 182, 99);
    rect(0,0,600,600);
  }
  else if (toolChoice == 'y' || toolChoice == 'Y') { // Change background to Blank
    
    strokeWeight(0);
    fill(screenbg);
    rect(0,0,600,600);
  }
  else if (toolChoice == 'a' || toolChoice == 'A') { // Grass color, bright
    
    strokeWeight(40);
    stroke(47, 220, 5);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
  else if (toolChoice == 's' || toolChoice == 'S') { // Grass color, shade
    
    strokeWeight(40);
    stroke(30, 148, 0);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
  else if (toolChoice == 'd' || toolChoice == 'D') { // Color White thin
    
    strokeWeight(2);
    stroke(255);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
  else if (toolChoice == 'f' || toolChoice == 'F') { // Color White thick
    
    strokeWeight(10);
    stroke(255);
    line(mouseX, mouseY, pmouseX, pmouseY);
    strokeWeight(1);
  }
 }
 
function testbox(r, g, b) {
// this is a test function that will show you how you can put your own functions into the sketch
  x = mouseX;
  y = mouseY;
  fill(r, g, b);
  rect(x-50, y-50, 100, 100);

}

function clear_print() {
// this will do one of two things, x clears the screen by resetting the background
// p calls the routine saveme, which saves a copy of the screen
  if (key == 'x' || key == 'X') {
    background(screenbg); // set the screen back to the background color
  } else if (key == 'p' || key == 'P') {
     saveme();  // call saveme which saves an image of the screen
  }
}

function saveme(){
    //this will save the name as the intials, date, time and a millis counting number.
    // it will always be larger in value then the last one.
  filename=initials+day() + hour() + minute() +second();
  if (second()!=lastscreenshot) { // don't take a screenshot if you just took one
    saveCanvas(filename, 'jpg');
    key="";
  }
  lastscreenshot=second(); // set this to the current second so no more than one per second
  
}
