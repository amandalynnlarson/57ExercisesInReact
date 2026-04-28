import {useState} from 'react'

function Exercise02() {
    const [text, setText] = useState('')

    return (
        <>
            <h1>Exercise 02 - Counting Characters</h1>

            <form onSubmit={(e) => e.preventDefault()} >
                <label htmlFor='textInput'>Enter text </label>
                <input 
                    id="textInput"
                    name="text"
                    value={text}
                    onChange={(e) => {
                        const nextText = e.target.value
                        setText(nextText)
                    }}
                />

                {text.length > 0 ? <p>{text} has {text.length} characters</p> : null}
            </form>
        </>
    )
}

export default Exercise02
