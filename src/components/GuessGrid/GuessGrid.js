import React from "react";

import { range } from "../../utils";

const Guess = ({ guess }) => {
  return (
    <p class="guess">
      {guess.checkResult.map((result) => (
        <span class={`cell ${result.status}`}>{result.letter}</span>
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
        <Guess guess={guess} key={guess.uuid} />
      ))}
      {range(nEmptyGuesses).map(() => (
        <EmptyGuess />
      ))}
    </div>
  );
}

export default GuessGrid;
