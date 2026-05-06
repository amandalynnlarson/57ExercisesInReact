import {useState} from 'react';

type Submitted = { 
    age: number
    retirementAge: number
} | null

const Exercise06 = () => {
    const [submitted, setSubmitted] = useState<Submitted>(null)
    const [inputs, setInputs] = useState({age: '', retirementAge: ''})

    const timestamp = new Date().getFullYear()

    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        setSubmitted({
            age: Number(inputs.age), 
            retirementAge: Number(inputs.retirementAge)
        })
    }

    return (
        <>
        <h1>Exercise 6 - Retirement Calculator</h1>
        <p>How long until you retire?</p>

        <form onSubmit={handleSubmit}>
            <label htmlFor='age'>Current Age: </label>
            <input 
                id='age'
                name='age'
                value={inputs.age}
                type='number'
                required 
                onChange={e => setInputs({...inputs, age: e.target.value})}
            />
            <br />
            <label htmlFor='retirementAge'>What age do you want to retire? </label>
            <input 
                id='retirementAge'
                name='retirementAge'
                value={inputs.retirementAge}
                type='number'
                required 
                onChange={e => setInputs({...inputs, retirementAge: e.target.value})}
            />
            <br />
            <button type='submit'>Submit</button>
        </form>
        {submitted && (
            <p>You have {submitted.retirementAge - submitted.age} years until you retire. It's {timestamp}, so you will retire in {Number(timestamp) + submitted.retirementAge - submitted.age}</p>
        )}
    </>
    )
}

export default Exercise06;