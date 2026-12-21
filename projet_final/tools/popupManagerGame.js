import data from '../assets/data/anxietyProvokingWebsite.js';

let websites, distractions
let windowsCurrent = [], currentWindow, stateWindows = []
let windowsDistraction = []
let goalWindow, playerWindow
let state = 'pause'
let level = 0
let nbrTry = 0
let direction = 1
const stateLoosish = ['loose', 'sleep', 'rest']
let buttonRestart = document.querySelector('#restart')
let buttonNext = document.querySelector('#next')

window.playState = state


// Set event listeners for the start and stop buttons
export function initPopupHell() {
    websites = data.websites
    distractions = data.distractions

    window.addEventListener("captureReady", (event) => {
        createInstructionPopup()
        window.setTimeout(()=>{
            createLevel()
            requestAnimationFrame(animate)
        }, 300)
    });

    // Focus the window so that it doesn't diseapper if we mis click
    window.addEventListener('click', ()=>{
        for(let i = 0; i < windowsCurrent.length; i++){
            if(windowsCurrent[i]){
                windowsCurrent[i].focus()
            }
        }
    })
    buttonRestart.addEventListener('click', ()=>{
        createLevel()
    })
    buttonNext.addEventListener('click', ()=>{
        createLevel()
    })
}

function createDistractionWindow(){
    let randomIndex = Math.floor(Math.random()*(distractions.length))
    let randomTop, randomLeft, randomWidth, randomHeight
    if(level > 0){
        randomTop = Math.floor(Math.random()*(window.outerHeight)) - 300
        randomLeft = Math.floor(Math.random()*(window.outerWidth)) - 300
        randomWidth = Math.floor(Math.random()*(window.outerWidth)) - 200
        randomHeight= Math.floor(Math.random()*(window.outerHeight)) - 200
    } else {
        randomIndex = 0
        randomTop = 200
        randomLeft = 500
        randomWidth = 450
        randomHeight = 450
    }

    const windowFeatures = `left=${randomLeft},top=${randomTop},width=${randomWidth},height=${randomHeight}`
    const newWindow = window.open('about:blank', '', windowFeatures);
    if (newWindow) {

    newWindow.document.write(`
            <html>
                <head>
                    <title>Distraction ${randomIndex}</title>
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

        newWindow.document.title = 'Distraction' + randomIndex;
        newWindow.document.close();
    }
    // currentWindow = newWindow
    windowsDistraction.push(newWindow);
}

function createPlayerWindow(){
    let windowFeatures
    if(level > 2){
        windowFeatures = `left=0,top=0,width=100,height=100`
    }else {
        windowFeatures = `left=0,top=${window.innerHeight * 0.5 - 50},width=100,height=100`
    }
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
    const randomIndex = Math.floor(Math.random()*(websites.length))
    let windowFeatures
    if(level > 2){
        windowFeatures = `left=${window.outerWidth - 200},top=${window.innerHeight- 100},width=400,height=300`
    }else {

        windowFeatures = `left=${window.outerWidth - 200},top=${window.innerHeight * 0.5 - 100},width=400,height=300`
    }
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
            // On vérifie si on gagne
            if(playerWindow.screenLeft > window.outerWidth - 400){
                // COndition pour gagner
                createStatePopups('win')
                window.dispatchEvent(new CustomEvent("win"));

                state = 'pause'
                window.playState = state
                level += 1
                resetWindows()
                window.setTimeout(()=>{
                    buttonNext.classList.remove('hidden')
                }, 2000)
            } 
            // On vérifie si on est dans une distraction
            for(const distraction of windowsDistraction){
                if(playerWindow){

                    if(
                        // ON regarde dans la largeur
                        (
                            ((playerWindow.screenLeft ) > distraction.screenLeft) &&
                            ((playerWindow.screenLeft + playerWindow.outerWidth ) < (distraction.screenLeft + distraction.outerWidth) )
                        ) &&
                        (
                            // Dans la hauteur
                            ((playerWindow.screenTop ) > distraction.screenTop) &&
                            ((playerWindow.screenTop + playerWindow.outerHeight  ) < distraction.screenTop + distraction.outerHeight )
                        ) 
                    ){
                        // On envoit l'evenemtn perdu
                        window.dispatchEvent(new CustomEvent("loose"));
                        // const randomIndex = Math.floor(Math.random()*(stateLoosish.length))
                        createStatePopups(stateLoosish[nbrTry % stateLoosish.length])
                        nbrTry += 1

                        state = 'pause'
                        window.playState = state

                        resetWindows()
                        window.setTimeout(()=>{
                            buttonRestart.classList.remove('hidden')
                        }, 2000)
                    } else {
                        if(level == 1 ){
                            if(distraction && distraction === distractions[0]){
                                moveDistraction(distraction)
                            }
                        }
                    }
                }

            }
            if(state !== 'pause'){
                playerWindow.moveBy((level + 1), 0)
            }
        }
    }

    requestAnimationFrame(animate);
}

function  createStatePopups(state){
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
}

function  createInstructionPopup(){
    window.setTimeout(()=>{
        const path = `./instruction.html`
        const left = 0
        const top =  65
        const width = 400
        const height = 250

        // on arrete la boucle for si la dernière ligne est trop proche de la fin
        const windowFeatures = `left=${left},top=${top},width=${width},height=${height}`
        const newWindow = window.open(path, '', windowFeatures);
        windowsCurrent.push(newWindow)
    }, 10)
}

function resetWindows(){
    // Close le player
    if (playerWindow && !playerWindow.closed) {
        playerWindow.close();
    }
    playerWindow = null
    for(const distraction of windowsDistraction){
        if (distraction && !windowsDistraction.closed) {
            distraction.close();
        }        
    }
    if (goalWindow && !goalWindow.closed) {
        goalWindow.close();
    }        
    goalWindow = null
}

function createLevel(){
    window.dispatchEvent(new CustomEvent("playGame"));

    nbrTry = 0
    buttonRestart.classList.add('hidden')
    buttonNext.classList.add('hidden')
    goalWindow = createGoalWindow()
    playerWindow = createPlayerWindow()

    // window.setTimeout(()=>{
        for(let i = 0; i < (level) * 3 + 1 ; i++){
            createDistractionWindow()
        }
    // }, 3000)


    state = 'playing'
    window.playState = state
}

function moveDistraction(distraction){
    // FIX MOVING
        const screenHeight = window.screen.availHeight;
        const windowHeight = distraction.outerHeight;
        const currentTop = distraction.screenY;


        if (currentTop + windowHeight >= screenHeight) {
            direction = -1;
        }

        if (currentTop <= 0) {
            direction = 1;
        }
        distraction.moveBy(0, level * direction);
}