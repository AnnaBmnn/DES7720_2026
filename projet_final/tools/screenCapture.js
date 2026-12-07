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
    displaySurface: "window",
  },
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

    dumpOptionsInfo();

    window.setTimeout(()=>{
      openWindow()

    }, 2000)

  } catch (err) {
    console.error(err);
  }
}

function openWindow() {
  const windowFeatures = "left=100,top=100,width=320,height=320";
    window.open(
      "https://cfspart-idp.impots.gouv.fr/oauth2/authorize?authType=sso&nonce=S7ZEsiepMr1PuWC6PjuNfA&client_id=52ed02940b0f1c57512f2d6fd064dddffccdea03&state=02958ad4c93464a4f0496c18dd7762b965686169bbfc9a9db4b7d841017b0fff&response_type=code&scope=openid+profile+authChoice+otpEscape&prompt=login&redirect_uri=https%3A%2F%2Fcfspart.impots.gouv.fr%2F%3Fopenidconnectcallback%3D1",
      "_popup",
      windowFeatures,
    );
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