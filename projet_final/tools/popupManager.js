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
    const w = window.open('about:blank', '', 'width=400,height=300,left=100,top=100');
    if (w) {
        w.document.write(`
            <style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style>
            <iframe src="${ websites[0]}"></iframe>
        `);
        w.document.close();
        windows.push(w);
    }
    // windows.push(window.open(
    //   websites[0],
    //   "_popup",
    //   windowFeatures,
    // ));
    console.log(windows)
}

function animate() {
    if(windows && windows.length > 0){
        console.log('ICI')
        windows[0].moveBy(1, 1)
    }
    requestAnimationFrame(animate);

}