import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
import GuessGrid from "../GuessGrid";
import { useGuess } from "../../hooks";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import { HappyBanner, SadBanner } from "../ResultBanner";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const { guess, setGuess, resetGuess, guesses, addNewGuess } =
    useGuess(answer);

  const lastGuess = guesses.at(-1);
  const isGameWon = lastGuess && lastGuess.isCorrect;
  const isGameLost = guesses.length >= NUM_OF_GUESSES_ALLOWED;

  return (
    <>
      <GuessGrid guesses={guesses} />
      {isGameWon ? (
        <HappyBanner nGuesses={guesses.length} />
      ) : isGameLost ? (
        <SadBanner correctAnswer={answer} />
      ) : (
        <GuessInput
          guess={guess}
          setGuess={setGuess}
          resetGuess={resetGuess}
          addNewGuess={addNewGuess}
        />
      )}
    </>
  );
}

export default Game;
