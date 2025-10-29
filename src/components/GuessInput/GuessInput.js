import React from "react";
import { useGuess } from "../../hooks/use-guess";

function GuessInput() {
  const { guess, setGuess, resetGuess } = useGuess();

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(guess);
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
