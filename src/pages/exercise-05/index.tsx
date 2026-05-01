import {useState} from 'react';

type Submitted = {
    firstNumber: number
    secondNumber: number
} | null

const Exercise05 = () => {
   const [inputs, setInputs] = useState({ firstNumber: '', secondNumber: '' })
   const [submitted, setSubmitted] = useState<Submitted>(null)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmitted({
            firstNumber: Number(inputs.firstNumber),
            secondNumber: Number(inputs.secondNumber)
        })
    }

    return (
        <>
        <h1>Exercise 5 - Simple Math</h1>
        <p>Enter your numbers and receive the calculations</p>

        <form onSubmit={handleSubmit}>
            <label htmlFor='firstNumber'>First number: </label>
            <input 
                id='firstNumber'
                name='firstNumber'
                value={inputs.firstNumber}
                required
                type='number'
                onChange={(e) => setInputs({ ...inputs, firstNumber: e.target.value })}
            />
            <label htmlFor='secondNumber'>Second number: </label>
            <input 
                id='secondNumber'
                name='secondNumber'
                value={inputs.secondNumber}
                required
                type='number'
                onChange={(e) => setInputs({...inputs, secondNumber: e.target.value})}
            />
            <button type='submit'>Submit</button>
        </form>
        {submitted && (
            <>
                <p>{submitted.firstNumber} + {submitted.secondNumber} = {submitted.firstNumber + submitted.secondNumber}</p>
                <p>{submitted.firstNumber} - {submitted.secondNumber} = {submitted.firstNumber - submitted.secondNumber}</p>
                <p>{submitted.firstNumber} x {submitted.secondNumber} = {submitted.firstNumber * submitted.secondNumber}</p>
                <p>{submitted.firstNumber} / {submitted.secondNumber} = {submitted.secondNumber === 0 ? 'undefined' : submitted.firstNumber / submitted.secondNumber}</p>
            </>
        )}
    </>
    )
}

export default Exercise05;