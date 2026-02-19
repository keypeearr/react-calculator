import { useState } from 'react'
import './App.css'

function App() {
    const [current, setCurrent] = useState("0")
    const [operation, setOperation] = useState("")
    const [previous, setPrevious] = useState("")
    const [justCalculated, setJustCalculated] = useState(false)

    /**
     * Calculates the result of the pending operation
     * Returns the result as a string, or "Error" if invalid
     */
    function calculateResult(): string {
        if (!operation) {
            return current
        }

        const prev = Number(previous)
        const curr = Number(current)
        let result: number

        switch (operation) {
            case "add":
                result = prev + curr
                break
            case "subtract":
                result = prev - curr
                break
            case "multiply":
                result = prev * curr
                break
            case "divide":
                if (curr === 0) {
                    return "Error"
                }
                result = prev / curr
                break
            default:
                return current
        }

        return isNaN(result) ? "Error" : result.toString()
    }

    /**
     * Performs the pending operation and updates state
     * Used when equals is pressed
     */
    function performOperation() {
        const result = calculateResult()
        setOperation("")
        setPrevious("")
        setCurrent(result)
    }

    /**
     * Main operation handler for all button clicks
     */
    function operate(op: string) {
        switch (op) {
            case "delete":
                deleteOperation()
                break

            case "clear":
                clearOperation()
                break

            case "add":
            case "subtract":
            case "multiply":
            case "divide":
                handleOperatorPress(op)
                break

            case "percent":
                handlePercentPress()
                break

            case "equals":
                setJustCalculated(true)
                performOperation()
                break

            default:
                alert("Invalid operation")
                break
        }
    }

    /**
     * Handles when an operator (+, -, ×, ÷) is pressed
     */
    function handleOperatorPress(op: string) {
        setJustCalculated(false)

        if (current === "Error") {
            clearOperation()
            return
        }

        if (operation) {
            const result = calculateResult()
            setPrevious(result)
            setOperation(op)
            setCurrent("0")
        } else {
            setPrevious(current)
            setOperation(op)
            setCurrent("0")
        }
    }

    /**
     * Handles percent button press
     */
    function handlePercentPress() {
        if (operation === "add" || operation === "subtract") {
            const percentOfBase = (Number(previous) * Number(current)) / 100
            setCurrent(percentOfBase.toString())
        } else {
            setCurrent((Number(current) / 100).toString())
        }
    }

    /**
     * Clears all state (AC button)
     */
    function clearOperation() {
        setCurrent("0")
        setOperation("")
        setPrevious("")
        setJustCalculated(false)
    }

    /**
     * Deletes last digit (DEL button)
     */
    function deleteOperation() {
        if (current === "Error") {
            setCurrent("0")
            return
        }

        if (current === "0") {
            return
        }

        if (current.length === 1) {
            setCurrent("0")
            return
        }

        setCurrent(current.substring(0, current.length - 1))
    }

    /**
     * Appends a digit or decimal point to the current display
     */
    function append(value: string) {
        if (justCalculated) {
            setCurrent(value)
            setJustCalculated(false)
            return
        }

        if (current === "0" && value === "0") {
            return
        }

        if (value === "." && current.includes(".")) {
            return
        }

        if (current === "0" || current === "Error") {
            setCurrent(value)
            return
        }

        setCurrent(current + value)
    }

    return (
        <div className='flex w-screen h-screen bg-purple-400 justify-center items-center text-white'>
            <div className='flex flex-col bg-purple-800 h-fit w-fit justify-center px-6 py-4 rounded-3xl'>
                <div className='flex justify-end items-end h-full text-6xl rounded-2xl px-4 py-2'>
                    {current}
                </div>
                <div className='grid grid-cols-4 gap-2 mt-4'>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("delete")}
                    >
                        DEL
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("clear")}
                    >
                        AC
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("percent")}
                    >
                        %
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("divide")}
                    >
                        ÷
                    </button>

                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("7")}
                    >
                        7
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("8")}
                    >
                        8
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("9")}
                    >
                        9
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("multiply")}
                    >
                        ×
                    </button>

                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("4")}
                    >
                        4
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("5")}
                    >
                        5
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("6")}
                    >
                        6
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("subtract")}
                    >
                        −
                    </button>

                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("1")}
                    >
                        1
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("2")}
                    >
                        2
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("3")}
                    >
                        3
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("add")}
                    >
                        +
                    </button>

                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors opacity-0 cursor-default'
                    >
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append("0")}
                    >
                        0
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => append(".")}
                    >
                        .
                    </button>
                    <button
                        className='border rounded-[50%] bg-purple-400 h-16 w-16 hover:bg-purple-500 transition-colors'
                        onClick={() => operate("equals")}
                    >
                        =
                    </button>
                </div>
            </div>
        </div>
    )
}

export default App
