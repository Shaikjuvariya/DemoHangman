const words = ["javascript", "python", "java", "react", "node", "coding", "developer"];

let selectedWord = words[Math.floor(Math.random() * words.length)];
let guessedLetters = [];
let wrongLetters = [];
let chances = 6;

function displayWord() {
  const wordDisplay = selectedWord
    .split("")
    .map(letter => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");

  document.getElementById("wordDisplay").innerText = wordDisplay;

  if (!wordDisplay.includes("_")) {
    document.getElementById("message").innerText = "🎉 You Won!";
  }
}

function guessLetter() {
  const input = document.getElementById("letterInput");
  const letter = input.value.toLowerCase();
  input.value = "";

  if (!letter) return;

  if (selectedWord.includes(letter)) {
    if (!guessedLetters.includes(letter)) {
      guessedLetters.push(letter);
    }
  } else {
    if (!wrongLetters.includes(letter)) {
      wrongLetters.push(letter);
      chances--;
    }
  }

  document.getElementById("wrongLetters").innerText = wrongLetters.join(", ");
  document.getElementById("chances").innerText = chances;

  if (chances === 0) {
    document.getElementById("message").innerText = "💀 Game Over! Word was: " + selectedWord;
  }

  displayWord();
}

function restartGame() {
  selectedWord = words[Math.floor(Math.random() * words.length)];
  guessedLetters = [];
  wrongLetters = [];
  chances = 6;

  document.getElementById("wrongLetters").innerText = "";
  document.getElementById("chances").innerText = chances;
  document.getElementById("message").innerText = "";

  displayWord();
}

displayWord();