import React from "react";

function GuessResults({ guesses }) {
  return (
    <div class="guess-results">
      {guesses.map((guess) => (
        <p class="guess" key={guess.uuid}>
          {guess.value}
        </p>
      ))}
    </div>
  );
}

export default GuessResults;
