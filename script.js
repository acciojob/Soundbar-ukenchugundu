//your JS code here. If required.
const buttons = document.querySelectorAll(".btn");
const stopButton = document.querySelector(".stop");

let currentAudio = null;

function stopSound() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    stopSound();

    const sound = button.textContent.trim();
    currentAudio = new Audio(`sounds/${sound}.mp3`);
    currentAudio.play();
  });
});

stopButton.addEventListener("click", stopSound);