const videoElem = document.getElementById("video");
const videoBigElem = document.getElementById("videoBig");
const logElem = document.getElementById("log");
const startElem = document.getElementById("start");
const stopElem = document.getElementById("stop");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let index = 0;

// Options for getDisplayMedia()

const displayMediaOptions = {
  video: {
    displaySurface: "window",
  },
  audio: false,
};

// Set event listeners for the start and stop buttons
export function init() {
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
}


async function startCapture() {
    logElem.textContent = "";
  
    try {
      videoBigElem.srcObject =
      await navigator.mediaDevices.getDisplayMedia(displayMediaOptions);
      videoElem.srcObject = videoBigElem.srcObject 

      dumpOptionsInfo();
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
    ctx.drawImage(videoBigElem, index, 0, canvas.width , canvas.height);
    index = (index + 1) % canvas.height

    requestAnimationFrame(step);
}
requestAnimationFrame(step);