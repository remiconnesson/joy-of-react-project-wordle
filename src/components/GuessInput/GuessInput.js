import React from "react";

function GuessInput({ guess, setGuess, resetGuess, addNewGuess }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    addNewGuess(guess);
    resetGuess();
  };

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        required
        pattern="[A-Z]{5}"
        value={guess}
        onChange={(event) => setGuess(event.target.value)}
        autoComplete="off"
        id="guess-input"
        type="text"
      />
    </form>
  );
}

export function DisabledGuessInput({ guess }) {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input disabled id="guess-input" type="text" value={guess} />
    </form>
  );
}

export default GuessInput;
