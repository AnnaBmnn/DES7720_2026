import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites, distractions;
let windowsCurrent = [];
let windowsHistory = [];
let indexWindow = 0

// Set event listeners for the start and stop buttons
export function initPopupHell() {
    websites = data.websites;
    distractions = data.distractions;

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

    // Focus the window so that it doesn't diseapper if we mis click
    window.addEventListener('click', ()=>{
        for(let i = 0; i < windowsCurrent.length; i++){
            windowsCurrent[i].focus()
        }
    })
}

function openWindow() {
    // TO DO : randomize

    // windowsCurrent.push(newWindow);
    // w.addEventListener('beforeunload', () => {
    //     console.log('La fenêtre va se fermer');
    // });
    // console.log(windows)
    createIframeWindow();

}

function createIframeWindow(
    windowFeatures = "left=100,top=100,width=320,height=320"
){
    // TO DO : randomize l'url 
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {
        newWindow.document.write(`
            <style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style>
            <iframe src="${ distractions[0]}"></iframe>
        `);
        newWindow.document.close();
        newWindow.addEventListener('beforeunload', (newWindow) => {
            console.log(newWindow)
            console.log('La fenêtre va se fermer');

        });
    }
    windowsCurrent.push(newWindow);
}

function createWindow(
    windowFeatures = "left=100,top=100,width=320,height=320"
  
){
    const newWindow = window.open(
      websites[0],
      "_popup",
      windowFeatures,
    )
    return newWindow
}

function animate() {

    if(windowsCurrent && windowsCurrent.length > 0){
        windowsCurrent[0].moveBy(1, 1)
        for (let i = windowsCurrent.length - 1; i >= 0; i--) {
            if(windowsCurrent[i].closed){
                const windowRemoved = windowsCurrent.splice(i, 1);
                windowsHistory.push(...windowRemoved);
            }


        }
        // Si on a fermé toutes les fenetres, mais qu'il y en a déjà eu une de fermée
        if(windowsCurrent.length == 0 && windowsHistory.length > 0){
            console.log('toutes les fenetres sont fermé')
            for(let i = 0; i < windowsHistory.length * 2; i++){
                createIframeWindow()
            }
        }
    }
    requestAnimationFrame(animate);

}