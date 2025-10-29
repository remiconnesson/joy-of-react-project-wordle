import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
import GuessResults from "../GuessResults";
import GuessGrid from "../GuessGrid";
import { useGuess } from "../../hooks";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const { guess, setGuess, resetGuess, guesses, addNewGuess } = useGuess();

  return (
    <>
      <GuessGrid guesses={guesses} />
      <GuessInput
        guess={guess}
        setGuess={setGuess}
        resetGuess={resetGuess}
        addNewGuess={addNewGuess}
      />
      <GuessResults guesses={guesses} />
    </>
  );
}

export default Game;
