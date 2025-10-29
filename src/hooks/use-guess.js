import React from "react";

export const useGuess = () => {
  const [guess, _setGuess] = React.useState("");

  const setGuess = (value) => {
    if (value.length > 5) return;
    _setGuess(value.toUpperCase());
  };

  const resetGuess = () => {
    _setGuess("");
  };

  return { guess, setGuess, resetGuess };
};
