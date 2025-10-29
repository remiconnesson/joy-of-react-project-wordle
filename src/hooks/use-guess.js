import React from "react";

const formatGuess = (value) => {
  return value.toUpperCase();
};

class Guess {
  constructor(value) {
    this.value = formatGuess(value);
    this.#uuid = crypto.randomUUID();
  }

  #uuid;

  get uuid() {
    return this.#uuid;
  }
}

export const useGuess = () => {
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
    const newGuess = new Guess(value);
    _setGuesses([...guesses, newGuess]);
  };

  return { guess, setGuess, resetGuess, guesses, addNewGuess };
};
