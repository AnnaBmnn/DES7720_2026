const startElem = document.getElementById("start");

// Set event listeners for the start and stop buttons
export function initPopupHell() {
    window.addEventListener("captureReady", (event) => {
        console.log('CAPTURE READY IN POPUP')
        // myObject.setVideo(event.detail.stream);
        window.setTimeout(()=>{
            openWindow()
        // TO DO : increase the duration 
        }, 2000)
    });
}

function openWindow() {
    // TO DO : randomize
    const windowFeatures = "left=100,top=100,width=320,height=320";

    // TO DO : randomize l'url 
    window.open(
      "https://cfspart-idp.impots.gouv.fr/oauth2/authorize?authType=sso&nonce=S7ZEsiepMr1PuWC6PjuNfA&client_id=52ed02940b0f1c57512f2d6fd064dddffccdea03&state=02958ad4c93464a4f0496c18dd7762b965686169bbfc9a9db4b7d841017b0fff&response_type=code&scope=openid+profile+authChoice+otpEscape&prompt=login&redirect_uri=https%3A%2F%2Fcfspart.impots.gouv.fr%2F%3Fopenidconnectcallback%3D1",
      "_popup",
      windowFeatures,
    );
}