import { useState } from 'react'
import './App.css'
import GameStatus from './components/GameStatus'
import Header from './components/Header'
import LanguageList from './components/LanguageList'
import { languages } from './languages'
import LetterButton from './components/LetterButton'
import { getRandomWord } from './utils'
import clsx from 'clsx'
import Confetti from 'react-confetti'

function App() {
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState(Array<string>);

  const numGuessesLeft = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(val => !currentWord.includes(val)).length;
  const isGameWon = currentWord.split('').every(letter => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= numGuessesLeft;
  const isGameOver = isGameWon || isGameLost;
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const alphabet = "abcdefghijklmnopqrstuvwxyz";


  const languageElemnet = languages.map((lang, index) => {
    return (
      <LanguageList
        key={lang.name}
        backgroundColor={lang.backgroundColor}
        color={lang.color}
        name={lang.name}
        isLost={index < wrongGuessCount}
      />
    )
  });

  const letterElements = currentWord.split('').map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter);
    const letterClassName = clsx(
      isGameLost && !guessedLetters.includes(letter) && "missed-letter"
    )
    return (
      <span key={index} className={letterClassName}>
        {shouldRevealLetter ? letter.toUpperCase() : ''}
      </span>
    );
  });

  const keyboardElements = alphabet.split('').map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    // <button onClick={() => handleGuessing(letter)} key={letter}>{letter}</button>
    return (
      <LetterButton
        isGameOver={isGameOver}
        key={letter}
        letter={letter.toUpperCase()}
        isCorrect={isCorrect}
        isWrong={isWrong}
        onClick={() => handleGuessing(letter)}
        guessedLetters={guessedLetters}
      />
    )
  });

  function handleGuessing(letter: string) {
    setGuessedLetters(perv => (
      perv.includes(letter) ?
        perv :
        [...perv, letter]
    ));
  }


  function startNewGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([])
  }

  return (
    <main>
      {isGameWon && <Confetti 
                      recycle={false}
                      numberOfPieces={1000}
                    />}
      <Header />
      <GameStatus
        isGameWon={isGameWon}
        isGameLost={isGameLost}
        isGameOver={isGameOver}
        isLastGuessIncorrect={isLastGuessIncorrect}
        wrongGuessCount={wrongGuessCount}
      />
      <section className='language-chips'>
        {languageElemnet}
      </section>
      <section className='word'>
        {letterElements}
      </section>

      {/* Combined visually-hidden aria-live region for status updates */}
      <section aria-live="polite" role="status" className='sr-only'>
        <p>
          {currentWord.includes(lastGuessedLetter) ? 
            `Correct! The letter ${lastGuessedLetter} is in the word`
            : `Sorry, the letter ${lastGuessedLetter} is not in the word`}
            You have {numGuessesLeft} attempts left.
        </p>
        <p>Current word: {
          currentWord
            .split("")
            .map(letter => guessedLetters.includes(letter) ? letter + "." : "blank.")
            .join(" ")
        }
        </p>
      </section>

      <section className='keyboard'>
        {keyboardElements}
      </section>
      {isGameOver && <button onClick={startNewGame} className="new-game">New Game</button>}
    </main>
  )
}

export default App
