import React from "react";

function GuessInput({ guess, setGuess, resetGuess, addNewGuess }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    addNewGuess(guess);
    resetGuess();
  };

  return (
    <form onSubmit={handleSubmit} class="guess-input-wrapper">
      <label for="guess-input">Enter guess:</label>
      <input
        required
        pattern="[A-Z]{5}"
        value={guess}
        onChange={(event) => setGuess(event.target.value)}
        autocomplete="off"
        id="guess-input"
        type="text"
      />
    </form>
  );
}

export default GuessInput;
