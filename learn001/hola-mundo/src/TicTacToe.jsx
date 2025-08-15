//  import './css/TicTacToe.css'

import { useState } from 'react'
import confetti from "canvas-confetti"
import { Square } from './components/Square.jsx'
import { TURNS } from './constants.js'
import { checkWinnerFrom, checkEndGame } from './logic/board.js'
import { WinnerModal } from './components/WinnerModal.jsx'
import { saveGameToStorage, resetGameStorage } from './logic/storage/index.js'
//const TURNS = {X:'x', O:'o'}


export function TicTacToe() {

    // const [board, setBoard] = useState(Array(9).fill(null));
    const [board, setBoard] = useState(() => {
        const boardFromStorage = window.localStorage.getItem('board')
        if (boardFromStorage) return JSON.parse(boardFromStorage)
        return Array(9).fill(null)
    });

    const [turn, setTurn] = useState(() => {
        const turnFromStorage = window.localStorage.getItem('turn')
        return turnFromStorage ?? TURNS.X
    })

    const [winner, setWinner] = useState(null)

    const updateBoard = (index) => {
        //console.log("boardindex")
        //console.log(board[index])
        // console.log(index)
        if (board[index] || winner) return
        // if (board[index]) return
        // actualizar el tablero
        const newBoard = [...board]
        newBoard[index] = turn
        setBoard(newBoard)
        // cambiar el turno
        const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X
        setTurn(newTurn)

        saveGameToStorage({
            board: newBoard,
            turn: newTurn
        })

        const newWinner = checkWinnerFrom(newBoard)
        if (newWinner) {
            confetti()
            // alert('Un ganador');
            // alert(newWinner);
            setWinner(newWinner)
        } else if (checkEndGame(newBoard)) {
            setWinner(false) // empate
        }
    }

    const resetGame = () => {
        setBoard(Array(9).fill(null))
        setTurn(TURNS.O)
        setWinner(null)

        resetGameStorage()
    }


    return (
        <main className="board">
            <h1>Tic Tac Toe</h1>
            <button onClick={resetGame}>Reset del juego</button>
            <section className='game'>
                {
                    board.map((_, index) => {
                        return (
                            <div className='cell' key={index} >
                                <span className='cell__content' >
                                    <Square
                                        key={index}
                                        index={index}
                                        updateBoard={updateBoard}
                                    >
                                        {board[index]}
                                    </Square>
                                </span>
                            </div>
                        )
                    })
                }
            </section>

            <section className='turn'>
                <Square isSelected={turn === TURNS.X}>
                    {TURNS.X}
                </Square>
                <Square isSelected={turn === TURNS.O}>
                    {TURNS.O}
                </Square>
            </section>

            <WinnerModal resetGame={resetGame} winner={winner} />

        </main>
    )
}