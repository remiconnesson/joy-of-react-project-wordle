import React from "react";
import { checkGuess, isCorrectGuess } from "../game-helpers";

const formatGuess = (value) => {
  return value.toUpperCase();
};

class Guess {
  constructor(value, checkResult) {
    if (value.length !== 5) throw new Error("Guess must be 5 letters long");
    this.value = formatGuess(value);
    this.#uuid = crypto.randomUUID();
    this.checkResult = checkResult;
    this.isCorrect = isCorrectGuess(this.checkResult);
  }

  #uuid;

  get uuid() {
    return this.#uuid;
  }
}

export const useGuess = (answer) => {
  const [guess, _setGuess] = React.useState("");
  const [guesses, _setGuesses] = React.useState([]);

  const setGuess = (value) => {
    if (value.length > 5) return;
    _setGuess(formatGuess(value));
  };

  const resetGuess = () => {
    _setGuess("");
  };

  const addNewGuess = (value) => {
    const newGuess = new Guess(value, checkGuess(value, answer));
    _setGuesses([...guesses, newGuess]);
  };

  return { guess, setGuess, resetGuess, guesses, addNewGuess };
};
