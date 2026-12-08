import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites;
let windowsCurrent = [];
let windowsHistory = [];
let indexWindow = 0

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
    // const w = window.open('about:blank', '', 'width=600,height=300,left=100,top=100');
    // if (w) {
    //     w.document.write(`
    //         <style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style>
    //         <iframe src="${ websites[5]}"></iframe>
    //     `);
    //     w.document.close();
    //     windows.push(w);
    // }
    const newWindow = window.open(
      websites[0],
      "_popup",
      windowFeatures,
    )
    windowsCurrent.push(newWindow);
    // w.addEventListener('beforeunload', () => {
    //     console.log('La fenêtre va se fermer');
    // });
    // console.log(windows)
}

function animate() {

    if(windowsCurrent && windowsCurrent.length > 0){
    //     const windowsClosed = windowsCurrent.filter(windowCurrent => windowCurrent.closed == true );
    //     windowsHistory.push(...windowsClosed);

    //     // Si on a fermé toutes les fenetres, mais qu'il y en a déjà eu une de fermée
    //     if(windowsCurrent.length == 0 && windowsHistory.length > 0){
    //         console.log('toutes les fenetres sont fermé')
    //     }
    }
    requestAnimationFrame(animate);

}