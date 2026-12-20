const videoElem = document.getElementById("video");
const videoBigElem = document.getElementById("videoBig");
const logElem = document.getElementById("log");
const startElem = document.getElementById("start");
const stopElem = document.getElementById("stop");

let index = 0;
let canvas, ctx; 
let images;
let imagesDrawn = [];
let intervalForMessage;

// Options for getDisplayMedia()
const WIDTH = window.innerWidth, HEIGHT = window.innerHeight;


const displayMediaOptions = {
  video: {
    displaySurface: "monitor",
  },
  selfBrowserSurface: "exclude",
  surfaceSwitching: "exclude",
  audio: false,
};

// Set event listeners for the start and stop buttons
export function init() {
  preloadImages()
  canvas = document.getElementById("canvasScreenCapture");
  ctx = canvas.getContext("2d");

  canvas.width = 1024;          // final size now, before three.js sees it
  canvas.height = 1024;
  videoElem.width = 1024;          // final size now, before three.js sees it
  videoElem.height = 1024;
  videoBigElem.width = 1024;          // final size now, before three.js sees it
  videoBigElem.height = 1024;
  console.log(canvas)
  startElem.addEventListener(
    "click",
    (evt) => {
      startCapture();
    },
    false,
    );

    stopElem.addEventListener(
    "click",
    (evt) => {
      stopCapture();
    },
    false,
    );
  return canvas;

}

async function preloadImages() {
    const sources = [
        ".././assets/img/inspirationnal-mantras/go-faster.svg",
        ".././assets/img/inspirationnal-mantras/go-faster-1.svg",
        ".././assets/img/inspirationnal-mantras/go-faster-2.svg",
        ".././assets/img/inspirationnal-mantras/go-faster-3.svg",
        ".././assets/img/inspirationnal-mantras/go-faster-4.svg",
        ".././assets/img/inspirationnal-mantras/go-faster-5.svg",
    ];

    images = await Promise.all(
        sources.map(src => loadImage(src))
    );
}
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();

        img.onload = () => resolve(img);
        img.onerror = reject;

        img.src = src;
    });
}

async function startCapture() {
  logElem.textContent = "";
  try {
    videoBigElem.srcObject =
    await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);
    videoElem.srcObject = videoBigElem.srcObject 

    // dumpOptionsInfo();
    window.dispatchEvent(new CustomEvent("captureReady"));
    startElem.classList.add('hidden')
  } catch (err) {
    console.error(err);
  }
}



function stopCapture(evt) {
    let tracks = videoElem.srcObject.getTracks();
  
    tracks.forEach((track) => track.stop());
    videoElem.srcObject = null;
    videoBigElem.srcObject = null;
}

function dumpOptionsInfo() {
    const videoTrack = videoElem.srcObject.getVideoTracks()[0];
  
    console.log("Track settings:");
    console.log(JSON.stringify(videoTrack.getSettings(), null, 2));
    console.log("Track constraints:");
    console.log(JSON.stringify(videoTrack.getConstraints(), null, 2));
}

function addImage(){
  const randomIndex = Math.floor(Math.random()*(images.length))
  const image = images[randomIndex]
  const randomWidth = Math.floor(Math.random()*(canvas.width - 50)) + 50;
  const ratio = image.height / image.width;
  const randomHeight = randomWidth * ratio;

  const newImage = {
    img: image,
    top: Math.floor(Math.random()*(canvas.height)) - randomHeight,
    left: Math.floor(Math.random()*(canvas.width)) - randomWidth,
    width: randomWidth,
    height: randomHeight
  }
  imagesDrawn.push(newImage)
} 


function step() {
  if(window.playState == 'playing'){
    ctx.drawImage(videoBigElem, 0, 0, canvas.width , canvas.height);
    for(const image of imagesDrawn){
      ctx.drawImage(image.img, image.top, image.left, image.width , image.height);
    }
    if(!intervalForMessage){
      intervalForMessage = setInterval(addImage, 1000)
      // ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }else {
    if(intervalForMessage){
      intervalForMessage = null
      imagesDrawn = []
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(videoBigElem, index, 0, canvas.width , canvas.height);
    index = (index + 1) % canvas.height
  }


  requestAnimationFrame(step);
}
requestAnimationFrame(step);