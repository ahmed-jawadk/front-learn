let playGame = confirm("Shall we play a game?");

if (playGame) {
  while (playGame) {
    const playerChoice = prompt("Choose: rock, paper, or scissors");

    // If user pressed Cancel
    if (playerChoice === null) {
      alert("I guess you changed your mind. Maybe next time.");
      break;
    }

    // If user typed nothing (or only spaces)
    if (playerChoice.trim() === "") {
      alert("You didn't type anything.");
      continue;
    }

    const playerOne = playerChoice.trim().toLowerCase();

    if (playerOne === "rock" || playerOne === "paper" || playerOne === "scissors") {
      const rpsArray = ["rock", "paper", "scissors"];
      const computer = rpsArray[Math.floor(Math.random() * 3)];

      const result =
        playerOne === computer
          ? "Tie game!"
          : playerOne === "rock" && computer === "paper"
          ? `Computer: ${computer}\nPlayer: ${playerOne}\nComputer wins!`
          : playerOne === "paper" && computer === "scissors"
          ? `Computer: ${computer}\nPlayer: ${playerOne}\nComputer wins!`
          : playerOne === "scissors" && computer === "rock"
          ? `Computer: ${computer}\nPlayer: ${playerOne}\nComputer wins!`
          : `Computer: ${computer}\nPlayer: ${playerOne}\nPlayer wins!`;

      alert(result);

      playGame = confirm("Play again?");
      if (!playGame) alert("Ok, maybe next time.");
    } else {
      alert("Please type: rock, paper, or scissors.");
      continue;
    }
  }
} else {
  alert("Ok, maybe next time.");
}
