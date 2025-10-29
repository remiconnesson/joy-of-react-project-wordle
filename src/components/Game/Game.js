import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput";
import { useGuess } from "../../hooks";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const { guess, setGuess, resetGuess } = useGuess();

  return (
    <>
      <GuessInput guess={guess} setGuess={setGuess} resetGuess={resetGuess} />
    </>
  );
}

export default Game;
