import { useState } from "react"

function Exercise01() {
    const [inputValue, setInputValue] = useState("")
    const [name, setName] = useState("")

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setName(inputValue)
    }

    return (
        <>
            <h1>Exercise 01 - Saying Hello</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="nameInput">What is your name?</label>
                <input 
                    id="nameInput"
                    name="name" 
                    value={inputValue} 
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
            <p>Hello {name || "there"}, nice to meet you!</p>
        </>
    )
}

export default Exercise01