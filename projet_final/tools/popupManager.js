import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites;
let windows = [];

// Set event listeners for the start and stop buttons
export function initPopupHell() {
    websites = data.websites;

    console.log(data)
    window.addEventListener("captureReady", (event) => {
        console.log('CAPTURE READY IN POPUP')
        // myObject.setVideo(event.detail.stream);
        window.setTimeout(()=>{
            openWindow()
            
            requestAnimationFrame(animate);
            // TO DO : the more window the faster
        }, 2000)
    });

}

function openWindow() {
    // TO DO : randomize
    const windowFeatures = "left=100,top=100,width=320,height=320";

    // TO DO : randomize l'url 

    windows.push(window.open(
      websites[0],
      "_popup",
      windowFeatures,
    ));
    console.log(windows)
}

function animate() {
    if(windows && windows.length > 0){
        console.log('ICI')
        windows[0].moveBy(1, 1)
    }
    requestAnimationFrame(animate);

}