import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites, distractions;
let windowsCurrent = [], windowsLoose = [];
let windowsDistraction = [];
let indexWindow = 0
let currentWindow
let goalWindow, playerWindow
let state = 'playing'


// Set event listeners for the start and stop buttons
export function initPopupHell() {
    websites = data.websites;
    distractions = data.distractions;

    window.addEventListener("captureReady", (event) => {
        console.log('CAPTURE READY IN POPUP')

        // myObject.setVideo(event.detail.stream);
        window.setTimeout(()=>{
            loosePopup()
            // goalWindow = createWindow()
            // windowsCurrent.push(goalWindow)
            // playerWindow = createPlayerWindow()
            // windowsCurrent.push(playerWindow)
            // createDistractionWindow()
            requestAnimationFrame(animate);
            // TO DO : the more window the faster
        }, 300)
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

function createDistractionWindow(){
    const randomIndex = Math.floor(Math.random()*(distractions.length))
    // const randomTop = Math.floor(Math.random()*(window.innerHeight)) - 300
    // const randomLeft = Math.floor(Math.random()*(window.innerWidth)) - 300
    // const randomWidth = Math.floor(Math.random()*(window.innerWidth)) - 200
    // const randomHeight= Math.floor(Math.random()*(window.innerHeight)) - 200
    const randomTop = 200
    const randomLeft = 500
    const randomWidth = 100
    const randomHeight = 100

    const windowFeatures = `left=${randomLeft},top=${randomTop},width=${randomWidth},height=${randomHeight}`
    console.log(windowFeatures)
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {

        newWindow.document.write(`
            <style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style>
            <iframe src="${ distractions[randomIndex]}"></iframe>
        `);
        newWindow.document.close();
    }
    currentWindow = newWindow
    windowsDistraction.push(newWindow);
}

function createPlayerWindow(){
    const windowFeatures = `left=200,top=${window.innerHeight * 0.5 - 50},width=100,height=100`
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
    if(state == 'playing'){
        if(playerWindow){
            if(playerWindow.screenLeft <= window.innerWidth - 200){
                playerWindow.moveBy(1, 0)
            } else {
                console.log('WIN')
                state = 'pause'
            }
            for(const distraction of windowsDistraction){
                if(playerWindow.screenLeft > distraction.screenLeft && (playerWindow.screenTop) > distraction.screenTop ){
                    console.log('LOOSE')
                    loosePopup()
                    state = 'pause'
                }
            }
        }
    }

    requestAnimationFrame(animate);
}

function loosePopup(){
    let loosePopups = []
    for(let i = 0; i < 5; i++){
        window.setTimeout(function(){
            const width = i * 100 * 1.5 + 100;
            const height = width * 0.5;
            const left = window.outerWidth * 0.5 - width * 0.5
            const top = window.outerHeight * 0.5 - height * 0.5
            const windowFeatures = `left=${left},top=${top},width=${width},height=${height}`
            const newWindow = window.open('./loose.html', '', windowFeatures);
            windowsCurrent.push(newWindow)
            windowsLoose.push(newWindow)

            windowsLoose.forEach((win, index) => {
                const reverseIndex = windowsLoose.length - 1 - index;

                setTimeout(() => {
                    windowsLoose[reverseIndex].focus();
                }, index * 300);
            });
        }, 1000)
    }


    // return newWindow
}