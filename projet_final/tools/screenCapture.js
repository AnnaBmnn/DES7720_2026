const videoElem = document.getElementById("video");
const videoBigElem = document.getElementById("videoBig");
const logElem = document.getElementById("log");
const startElem = document.getElementById("start");
const stopElem = document.getElementById("stop");

let index = 0;
let canvas, ctx; 

// Options for getDisplayMedia()
const WIDTH = 640, HEIGHT = 480;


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
  canvas = document.getElementById("canvasScreenCapture");
  ctx = canvas.getContext("2d");

  canvas.width = WIDTH;          // final size now, before three.js sees it
  canvas.height = HEIGHT;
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


function step() {
  console.log(window.playState)
  if(window.playState == 'playing'){
    ctx.drawImage(videoBigElem, 0, 0, canvas.width , canvas.height);
  }else {
    ctx.drawImage(videoBigElem, index, 0, canvas.width , canvas.height);
    index = (index + 1) % canvas.height
  }


  requestAnimationFrame(step);
}
requestAnimationFrame(step);