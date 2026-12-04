let font;
let number = 0;

function preload() {


}

async function setup() {
    await document.fonts.ready;

    createCanvas(640, 640);


    background(0);

    setInterval(showNumber, 1000);
}

function draw() {

    fill(255);
    textSize(100);
    textAlign(CENTER, CENTER);

    // showNumber();
}

function showNumber() {
    number += 1;

    textFont('Sixtyfour');
    text(number, width / 2, 50);

    console.log('SHOW NUMBER')

}

function mousePressed() {
}
