import clsx from "clsx";

const LetterButton = ({
    letter,
    isCorrect,
    isWrong,
    isGameOver,
    onClick,
    guessedLetters,
}: {
    letter: string,
    isCorrect: boolean,
    isWrong: boolean,
    isGameOver: boolean,
    onClick: any,
    guessedLetters: string[],
}) => {
    return (
        <button
            className={
                clsx({
                    'btn-correct': isCorrect,
                    'btn-wrong': isWrong,
                })
            }
            disabled={isGameOver}
            aria-disabled={guessedLetters.includes(letter)}
            aria-label={`Letter ${letter}`}
            onClick={onClick}
        >
            {letter}
        </button>
    );
};

export default LetterButton;