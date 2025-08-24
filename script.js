const topLeft = document.querySelector(".top-left-panel");
const topRight = document.querySelector(".top-right-panel");
const bottomLeft = document.querySelector(".bottom-left-panel");
const bottomRight = document.querySelector(".bottom-right-panel");
const level = document.querySelector(".level");

let canClick = false;

//get a random pannel
const getrandomPanel = () => {
  const panels = [topLeft, topRight, bottomLeft, bottomRight];
  return panels[parseInt(Math.random() * 4)]; //returns a random pannel
};

//The sequence
const sequence = [getrandomPanel()];

let copySequence = [...sequence];

//Make the panel flash
const flash = (panel) => {
  return new Promise((resolve) => {
    panel.classList.add("active");
    setTimeout(() => {
      panel.classList.remove("active");
      setTimeout(() => {
        resolve(); //wait out before resolving:!for multiple time selected pannel
      }, 250);
    }, 1000);
  });
};

const sequenceFlash = async () => {
  for (const panel of sequence) {
    canClick = false;
    await flash(panel);
    canClick = true;
  }
};

//Play the click sound
const playClickSound = () => {
  const sound = new Audio("/sound/button-press.mp3");
  sound.play(); // Play the sound
};

//visual click effect
const clickVisual = (selectedPanel) => {
  selectedPanel.classList.add("pressed");
  setTimeout(() => {
    selectedPanel.classList.remove("pressed");
  }, 250);
};

//hanle click
const panelPressed = (selectedPanel) => {
  if (!canClick) return;
  const expectedPanel = copySequence.shift(); //store the right panel

  playClickSound();
  clickVisual(selectedPanel);

  if (selectedPanel === expectedPanel) {
    if (copySequence.length === 0) {
      sequence.push(getrandomPanel());
      copySequence = [...sequence];
      level.innerHTML = parseInt(level.innerText) + 1;
      sequenceFlash();
    }
  } else {
    alert("gameOver");
    window.location.reload();
  }
};
sequenceFlash();
