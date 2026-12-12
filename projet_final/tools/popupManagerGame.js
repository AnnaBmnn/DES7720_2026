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
        // myObject.setVideo(event.detail.stream);
        window.setTimeout(()=>{
            // statePopup('win')
            goalWindow = createGoalWindow()
            
            playerWindow = createPlayerWindow()
            // windowsCurrent.push(playerWindow)
            createDistractionWindow()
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

function createDistractionWindow(){
    const randomIndex = Math.floor(Math.random()*(distractions.length))
    // const randomTop = Math.floor(Math.random()*(window.innerHeight)) - 300
    // const randomLeft = Math.floor(Math.random()*(window.innerWidth)) - 300
    // const randomWidth = Math.floor(Math.random()*(window.innerWidth)) - 200
    // const randomHeight= Math.floor(Math.random()*(window.innerHeight)) - 200
    const randomTop = 200
    const randomLeft = 500
    const randomWidth = 450
    const randomHeight = 450

    const windowFeatures = `left=${randomLeft},top=${randomTop},width=${randomWidth},height=${randomHeight}`
    console.log(windowFeatures)
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {

    newWindow.document.write(`
            <html>
                <head>
                    <title>Distraction</title>
                    <style>
                        html, body { margin: 0; height: 100%; }
                        iframe { border: 0; width: 100%; height: 100%; }
                    </style>
                </head>
                <body>
                    <iframe src="${distractions[randomIndex]}"></iframe>
                </body>
            </html>
        `);

        newWindow.document.title = 'Distraction';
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
            <html>
                <head>
                    <title>Me</title>
                    <style>html,body{margin:0;height:100%}img{border:0;width:100%;height:100%;object-fit: cover;}</style>
                </head>
                <body>
                    <img src="../assets/img/monkey.gif"></iframe>
                </body>
            </html>
        `);

        newWindow.document.title = 'Me';
        newWindow.document.close();
    }
    windowsCurrent.push(newWindow)
    return newWindow
}

function createGoalWindow(){
    const randomIndex = Math.floor(Math.random()*(distractions.length))
    const windowFeatures = `left=${window.innerWidth - 200},top=${window.innerHeight * 0.5 - 100},width=400,height=300`
    console.log(windowFeatures)
    const newWindow = window.open(
      websites[randomIndex],
      "_popup",
      windowFeatures,
    )
    windowsCurrent.push(newWindow)
    return newWindow
}

function animate() {
    if(state == 'playing'){
        if(playerWindow){
            if(playerWindow.screenLeft <= window.outerWidth - 400){
                playerWindow.moveBy(1, 0)
            } else {
                // statePopup('win')
                console.log('WIN')
                state = 'pause'
            }
            for(const distraction of windowsDistraction){
                console.log(distraction.screenLeft)
                if(
                    // ON regarde dans la largeur
                    (
                        ((playerWindow.screenLeft ) > distraction.screenLeft) &&
                        ((playerWindow.screenLeft + playerWindow.outerWidth ) < (distraction.screenLeft + distraction.outerWidth) )
                    ) &&
                    (
                        ((playerWindow.screenTop ) > distraction.screenTop) &&
                        ((playerWindow.screenTop + playerWindow.outerHeight  ) < distraction.screenTop + distraction.outerHeight )
                    ) 
                ){
                    // statePopup('loose')
                    console.log('LOOSE')

                    state = 'pause'
                }
            }
        }
    }

    requestAnimationFrame(animate);
}


function  statePopup(state){
    const barTopWindow = 25
    const barTopPopup = 65
    const nbrPopupColumn = 3
    const width =  (window.outerWidth / nbrPopupColumn) 
    const height = (width * 0.25) + barTopPopup
    const nbrColumnRow = (window.outerHeight - barTopWindow) / height
    const nbrTotal = nbrPopupColumn * nbrColumnRow
    for(let i = 0; i < nbrTotal; i++){
        window.setTimeout(()=>{

            const path = i % 2 ? `./${state}.html` : `./you-${state}.html`
            const left = (i % nbrPopupColumn) * width
            const top =  barTopWindow + Math.floor(i / nbrPopupColumn) * (height + 40 ) 

            // on arrete la boucle for si la dernière ligne est trop proche de la fin
            if((top + height * 0.75 > window.outerHeight)) return 
            const windowFeatures = `left=${left},top=${top},width=${width},height=${height - 20}`
            const newWindow = window.open(path, '', windowFeatures);
            windowsCurrent.push(newWindow)
        }, 200)
    }


    // return newWindow
}
