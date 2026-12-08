import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites, distractions;
let windowsCurrent = [];
let windowsHistory = [];
let indexWindow = 0
let currentWindow
let goalWindow, playerWindow

// Set event listeners for the start and stop buttons
export function initPopupHell() {
    websites = data.websites;
    distractions = data.distractions;

    window.addEventListener("captureReady", (event) => {
        console.log('CAPTURE READY IN POPUP')

        // myObject.setVideo(event.detail.stream);
        window.setTimeout(()=>{
            goalWindow = createWindow()
            windowsCurrent.push(goalWindow)
            playerWindow = createPlayerWindow()
            windowsCurrent.push(playerWindow)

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

function createIframeWindow(){
    const randomIndex = Math.floor(Math.random()*(distractions.length))
    const randomTop = Math.floor(Math.random()*(window.innerHeight)) - 300
    const randomLeft = Math.floor(Math.random()*(window.innerWidth)) - 300
    const randomWidth = Math.floor(Math.random()*(window.innerWidth)) - 200
    const randomHeight= Math.floor(Math.random()*(window.innerHeight)) - 200

    const windowFeatures = `left=${randomLeft},top=${randomTop},width=${randomWidth},height=${randomHeight}`
    console.log(windowFeatures)
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {

        newWindow.document.write(`
            <style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style>
            <iframe src="${ distractions[randomIndex]}"></iframe>
        `);
        newWindow.document.close();
        newWindow.addEventListener('beforeunload', (newWindow) => {
            indexWindow += 1 
            createIframeWindow()
        });
    }
    currentWindow = newWindow
    windowsCurrent.push(newWindow);
}

function createPlayerWindow(){
    const windowFeatures = `left=0,top=${window.innerHeight * 0.5 - 50},width=100,height=100`
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {

        newWindow.document.write(`
            <style>html,body{margin:0;height:100%}img{border:0;width:100%;height:100%}</style>
            <img src="../assets/img/monkey.gif"></iframe>
        `);
        newWindow.document.close();
        newWindow.addEventListener('beforeunload', (newWindow) => {
            // indexWindow += 1 
            // createIframeWindow()
        });
    }
    return newWindow
}

function createWindow(){
    const windowFeatures = `left=${window.innerWidth - 200},top=${window.innerHeight * 0.5 - 100},width=400,height=300`
    console.log(windowFeatures)
    const newWindow = window.open(
      websites[0],
      "_popup",
      windowFeatures,
    )
    return newWindow
}

function animate() {
    if(playerWindow){
        console.log(playerWindow.screenLeft)
        console.log(goalWindow)
        console.log('-----')
        if(playerWindow.screenLeft <= window.innerWidth - 200){
            playerWindow.moveBy(1, 0)
        } else {
            console.log('WIN')
        }
        // if(indexWindow == 0){
        //     currentWindow.moveBy(0, 0)
        // }else if(indexWindow == 1){
        //     currentWindow.moveBy(1, 0)
        // } else if(indexWindow == 2){
        //     currentWindow.moveBy(0, 1)
        // } else if(indexWindow == 3){
        //     currentWindow.moveBy(1, 1)
        // }
        // for (let i = windowsCurrent.length - 1; i >= 0; i--) {
        //     if(windowsCurrent[i].closed){
        //         const windowRemoved = windowsCurrent.splice(i, 1);
        //         windowsHistory.push(...windowRemoved);
        //     }
        // }
        // Si on a fermé toutes les fenetres, mais qu'il y en a déjà eu une de fermée
        // if(windowsCurrent.length == 0 && windowsHistory.length > 0){
        //     console.log('toutes les fenetres sont fermé')
        //     for(let i = 0; i < windowsHistory.length + 1; i++){
        //         createIframeWindow()
        //     }
        // }
    }
    requestAnimationFrame(animate);

}