const dice = document.getElementById("dice");
const diceFaces = [
  [4], //1 (Só o meio)
  [0, 8], //2 (Diagonal)
  [0, 4, 8], //3 (Diagonal + meio)
  [0, 2, 6, 8], //4 (quatro cantos)
  [0, 2, 4, 6, 8], //5 (quatro cantos + meio)
  [0, 3, 6, 2, 5, 8], //6 (três pra um lado e três para o outro na vertical)
];

function createDots(face) {
  dice.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const dot = document.createElement("div");
    if (face.includes(i)) {
      dot.classList.add("dot");
    }
    dice.appendChild(dot);
  }
}
function rollDice() {
  dice.style.transform = "rotate(720deg)";
  setTimeout(() => {
    const randomFace = Math.floor(Math.random() * 6);
    createDots(diceFaces[randomFace]);
    dice.style.transform = "rotate(0)";
  }, 600);
}
createDots(diceFaces[0]);

const audio = new Audio("https://www.fesliyanstudios.com/play-mp3/6265");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    audio.play();
  });
});
