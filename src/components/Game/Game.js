import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
import GuessResults from "../GuessResults";
import GuessGrid from "../GuessGrid";
import { useGuess } from "../../hooks";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { HappyBanner, SadBanner } from "../ResultBanner";
import { DisabledGuessInput } from "../GuessInput";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const { guess, setGuess, resetGuess, guesses, addNewGuess } =
    useGuess(answer);

  const lastGuess = guesses.at(-1);
  if (lastGuess && lastGuess.isCorrect) {
    return (
      <>
        <HappyBanner nGuesses={guesses.length} />
        <DisabledGuessInput guess={guess} />
      </>
    );
  } else if (guesses.length >= NUM_OF_GUESSES_ALLOWED) {
    return (
      <>
        <SadBanner correctAnswer={answer} />
        <DisabledGuessInput guess={guess} />
      </>
    );
  } else {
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
}

export default Game;
