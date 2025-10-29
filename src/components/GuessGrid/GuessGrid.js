import React from "react";

import { range } from "../../utils";

const Guess = ({ guess }) => {
  if (guess.length !== 5) throw new Error("Guess must be 5 letters long");

  return (
    <p class="guess">
      {guess.split("").map((letter) => (
        <span class="cell">{letter}</span>
      ))}
    </p>
  );
};

const EmptyGuess = () => {
  return (
    <p class="guess" key={crypto.randomUUID()}>
      {range(5).map(() => (
        <span class="cell"> </span>
      ))}
    </p>
  );
};

function GuessGrid({ guesses }) {
  const upToLastSixGuesses = guesses.slice(-6);
  console.log(upToLastSixGuesses);
  const nEmptyGuesses = 6 - upToLastSixGuesses.length;

  return (
    <div class="guess-results">
      {upToLastSixGuesses.map((guess) => (
        <Guess guess={guess.value} key={guess.uuid} />
      ))}
      {range(nEmptyGuesses).map(() => (
        <EmptyGuess />
      ))}
    </div>
  );
}

export default GuessGrid;
