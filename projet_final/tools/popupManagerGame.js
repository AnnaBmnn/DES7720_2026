import data from '../assets/data/anxietyProvokingWebsite.js';

const startElem = document.getElementById("start");
let websites, distractions;
let windowsCurrent = [], windowsLoose = [], windowsWin = [];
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
            sleepPopup()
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
    const barTopWindow = 25
    const barTopPopup = 65
    const nbrPopupColumn = 3
    const width =  (window.outerWidth / nbrPopupColumn) 
    const height = (width * 0.25) + barTopPopup
    const nbrColumnRow = (window.outerHeight - barTopWindow) / height
    const nbrTotal = nbrPopupColumn * nbrColumnRow
    for(let i = 0; i < nbrTotal; i++){
        window.setTimeout(()=>{

            const path = i % 2 ? './loose.html' : './you-loose.html'
            const left = (i % nbrPopupColumn) * width
            const top =  barTopWindow + Math.floor(i / nbrPopupColumn) * (height + 40 ) 

            if(i == 0){
                console.log(width)
                console.log(height)
                console.log(width)
                console.log(left)
                console.log(top)
            }

            // on arrete la boucle for si la dernière ligne est trop proche de la fin
            if((top + height * 0.75 > window.outerHeight)) return 
            const windowFeatures = `left=${left},top=${top},width=${width},height=${height - 20}`
            const newWindow = window.open(path, '', windowFeatures);
            windowsCurrent.push(newWindow)
            windowsLoose.push(newWindow)
        }, 200)
    }


    // return newWindow
}
// Faire une seul fonction et passer en paramètre le type pour générer les paths
function winPopup(){
    const barTopWindow = 25
    const barTopPopup = 65
    const nbrPopupColumn = 3
    const width =  (window.outerWidth / nbrPopupColumn) 
    const height = (width * 0.25) + barTopPopup
    const nbrColumnRow = (window.outerHeight - barTopWindow) / height
    const nbrTotal = nbrPopupColumn * nbrColumnRow
    for(let i = 0; i < nbrTotal; i++){
        window.setTimeout(()=>{

            const path = i % 2 ? './win.html' : './you-win.html'
            const left = (i % nbrPopupColumn) * width
            const top =  barTopWindow + Math.floor(i / nbrPopupColumn) * (height + 40 ) 

            if(i == 0){
                console.log(width)
                console.log(height)
                console.log(width)
                console.log(left)
                console.log(top)
            }

            // on arrete la boucle for si la dernière ligne est trop proche de la fin
            if((top + height * 0.75 > window.outerHeight)) return 
            const windowFeatures = `left=${left},top=${top},width=${width},height=${height - 20}`
            const newWindow = window.open(path, '', windowFeatures);
            windowsCurrent.push(newWindow)
            windowsWin.push(newWindow)
        }, 200)
    }


    // return newWindow
}

function  sleepPopup(){
    const barTopWindow = 25
    const barTopPopup = 65
    const nbrPopupColumn = 3
    const width =  (window.outerWidth / nbrPopupColumn) 
    const height = (width * 0.25) + barTopPopup
    const nbrColumnRow = (window.outerHeight - barTopWindow) / height
    const nbrTotal = nbrPopupColumn * nbrColumnRow
    for(let i = 0; i < nbrTotal; i++){
        window.setTimeout(()=>{

            const path = i % 2 ? './sleep.html' : './you-sleep.html'
            const left = (i % nbrPopupColumn) * width
            const top =  barTopWindow + Math.floor(i / nbrPopupColumn) * (height + 40 ) 

            if(i == 0){
                console.log(width)
                console.log(height)
                console.log(width)
                console.log(left)
                console.log(top)
            }

            // on arrete la boucle for si la dernière ligne est trop proche de la fin
            if((top + height * 0.75 > window.outerHeight)) return 
            const windowFeatures = `left=${left},top=${top},width=${width},height=${height - 20}`
            const newWindow = window.open(path, '', windowFeatures);
            windowsCurrent.push(newWindow)
            windowsWin.push(newWindow)
        }, 200)
    }


    // return newWindow
}