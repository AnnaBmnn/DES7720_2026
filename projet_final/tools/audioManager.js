const audioPlaying = document.getElementById('audioPlaying')
const audioWatching = document.getElementById('audioWatching')

// Set event listeners for the start and stop buttons
export function initAudio() {

    window.addEventListener("captureReady", (event) => {
        console.log('ready')
        audioPlaying.play()
        audioWatching.pause()

    });
    window.addEventListener("loose", (event) => {
        // to do => audio loose
        audioPlaying.pause()

        audioWatching.play()
    });
    window.addEventListener("win", (event) => {
        // to do => audio win
        audioPlaying.pause()

        audioWatching.play()
    });
    window.addEventListener("playGame", (event) => {
        // to do => audio loose
        audioPlaying.play()
        audioWatching.pause()
    });

}
