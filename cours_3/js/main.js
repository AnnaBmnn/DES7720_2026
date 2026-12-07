let font;
let number = 0;
let points;

async function setup() {
    createCanvas(640, 640);
    background(0);

    font = await loadFont('./assets/fonts/ABCMaxiRoundMonoTrial-Regular.otf');

    console.log(font)
    textAlign(CENTER, CENTER);
    textFont(font)
    textSize(100);

    points = font.textToPoints(
        'COUCOUCOU', 
        width / 2, 
        height / 2,
        {
            sampleFactor: 0.2
        }
    )
    console.log(points)

    // setInterval(showNumber, 1000);
}

function draw() {
    clear()

    fill(255);
    textSize(100);
    textAlign(CENTER, CENTER);

    // showNumber();
    for( let p of points){
        let d = dist(mouseX, mouseY, p.x, p.y)
        let ellipseSize = map(d, 0, 100, 3, 20)
        ellipse(p.x, p.y, ellipseSize)
        console.log(p)
    }

}

function showNumber() {
    
    number += 1;

    textFont('Sixtyfour');
    text(number, width / 2, 50);

    console.log('SHOW NUMBER')


}

function mousePressed() {
}
