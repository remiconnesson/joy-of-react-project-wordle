import React from "react";

import { range } from "../../utils";

const Guess = ({ guess }) => {
  return (
    <p className="guess">
      {guess.checkResult.map((result, index) => (
        <span className={`cell ${result.status}`} key={index}>{result.letter}</span>
      ))}
    </p>
  );
};

const EmptyGuess = () => {
  return (
    <p className="guess">
      {range(5).map((index) => (
        <span className="cell" key={index}>
          {" "}
        </span>
      ))}
    </p>
  );
};

const sixEmptyGuesses = range(6).map(() => (
  <EmptyGuess key={crypto.randomUUID()} />
));

function GuessGrid({ guesses }) {
  const upToLastSixGuesses = guesses.slice(-6);
  const nEmptyGuesses = 6 - upToLastSixGuesses.length;

  return (
    <div className="guess-results">
      {upToLastSixGuesses.map((guess) => (
        <Guess guess={guess} key={guess.uuid} />
      ))}
      {sixEmptyGuesses.slice(6 - nEmptyGuesses, 6)}
    </div>
  );
}

export default GuessGrid;
