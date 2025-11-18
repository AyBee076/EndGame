import { useState } from "react";
import { languages } from "../src/languages";
import clsx from 'clsx';
import { getFarewellText } from "../src/utils";
import { randomWords } from "../src/utils";
import confetti from 'canvas-confetti';

const Header = () => {
  // State Values
  const [currentWord, setCurrentWord] = useState(randomWords().toUpperCase());
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const [guessedLetters, setGuessedLetters] = useState([]);


  // Derived values
  const isWrongArray = guessedLetters.filter(letter => !currentWord.includes(letter.toUpperCase()))
  const wrongGuessCount = isWrongArray.length
  const isGameLost = wrongGuessCount >= languages.length -1
  const isGameWon = currentWord.toLocaleLowerCase().split("").every(letter => guessedLetters.includes(letter))
  const isGameOver = isGameLost || isGameWon
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter.toUpperCase())
  console.log(isLastGuessIncorrect)


  // Static Values
const startNewGame = () => {
  setCurrentWord(randomWords().toUpperCase())
  setGuessedLetters([])
}


  function addGuessedLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
    );

    // ANOTHER ALTERNATIVE
    // setGuessedLetters((prevLetters) =>
    //   const lettersSet = new Set(prevLetters)
    // lettersSet.add(letter)
    // return Array.from(lettersSet)
    // );
  }

  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount
    const style = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
  const className = clsx('chip', {
    lost: isLanguageLost,
  });
    return (
      <span className={className} style={style} key={lang.name}>
        {lang.name}
      </span>
    );
  });

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter.toLocaleLowerCase())
    const letterClassName = clsx(
                isGameLost && !guessedLetters.includes(letter.toLocaleLowerCase()) && "missed-letter"
            )
  return (
  <span key={index} className={letterClassName}>{shouldRevealLetter ? letter : ""}</span>
  )

  });

  const keyboardLetters = alphabet.split("").map((letter, index) => {
    const isGuessed = guessedLetters.includes(letter)
    const isCorrect = isGuessed && currentWord.includes(letter.toUpperCase())
    const isWrong = isGuessed && !currentWord.includes(letter.toUpperCase())
    const className = clsx({
        correct: isCorrect,
        wrong: isWrong
    })


    return (
      <button disabled={isGameOver} className={className} key={index} id={index} onClick={() => addGuessedLetter(letter)}>
        {letter.toUpperCase()}
      </button>
    );
  });


    const gameStatusClass = clsx("game-status", {
          won: isGameWon,
          lost: isGameLost,
          farewell: !isGameOver && isLastGuessIncorrect
      })

   function renderGameStatus() {
          if (!isGameOver && isLastGuessIncorrect) {
              return (
                  <p className="farewell-message">
                      {getFarewellText(languages[wrongGuessCount - 1].name)}
                  </p>
              )
          }
  
          if (isGameWon) {
              return (
                  <>
                      <h2>You win!</h2>
                      <p>Well done! 🎉</p>
                  </>
              )
          } 
          if (isGameLost) {
              return (
                  <>
                      <h2>Game over!</h2>
                      <p>You lose! Better start learning Assembly 😭</p>
                     
                  </>
              )
          }
          
          return null
      }


      const shootConfetti = () => {
  confetti({
    particleCount: 100, // Number of particles
    spread: 70,         // How wide the confetti should spread (in degrees)
    origin: { y: 0.6 }  // Where the confetti starts (y=0 is top, y=1 is bottom)
  });
};


  return (
    <>
      <header>
        {
          isGameWon && shootConfetti()
        }
        <h1>Assembly: Endgame</h1>
                <p>Guess the word within 8 attempts to keep the
                programming world safe from Assembly!</p>
         <section className={gameStatusClass}>
                {renderGameStatus()}
            </section>
        <div className="languages-chips">{languageElements}</div>
        <div className="mystery-word">{letterElements}</div>
        <div className="keyboard">{keyboardLetters}</div>
        {isGameOver && <button onClick={startNewGame} className="new-game"> New Game </button>}
      </header>
    </>
  );
};

export default Header;
