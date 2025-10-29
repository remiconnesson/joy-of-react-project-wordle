import React from "react";

function GuessInput() {
  const [guess, _setGuess] = React.useState("");

  const setGuess = (value) => {
    if (value.length > 5) return;
    _setGuess(value.toUpperCase());
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(guess);
    setGuess("");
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
