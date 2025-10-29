import React from "react";

function GuessResults({ guesses }) {
  return (
    <div className="guess-results">
      {guesses.map((guess) => (
        <p className="guess" key={guess.uuid}>
          {guess.value}
        </p>
      ))}
    </div>
  );
}

export default GuessResults;
