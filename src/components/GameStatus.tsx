import clsx from "clsx";
import { getFarewellText } from "../utils";
import { languages } from "../languages";


export default function GameStatus(props: any) {
    const className = clsx('game-status', {
        won: props.isGameWon,
        lost: props.isGameLost,
        farewell: !props.isGameOver && props.isLastGuessIncorrect,
    })

    function renderGameStatus() {
        if (!props.isGameOver && props.isLastGuessIncorrect)
            return (
                <p className="farewell-message">
                    {getFarewellText(languages[props.wrongGuessCount - 1].name)}
                </p>
            );
        if (props.isGameWon)
            return (
                <>
                    <h2>You Win!</h2>
                    <p>Well done!🎉</p>
                </>
            );
        if (props.isGameLost)
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            );

    }

    return (
        <>
            <section aria-live="polite" role="status" className={className}>
                {renderGameStatus()}
            </section>
        </>

    );
}