import React, {useState} from 'react'

function Exercise03() {
    const [quote, setQuote] = useState<string>('')
    const [speaker, setSpeaker] = useState<string>('')
    const [submittedQuote, setSubmittedQuote] = useState<string>('')
    const [submittedSpeaker, setSubmittedSpeaker] = useState<string>('')

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmittedQuote(quote.trim())
        setSubmittedSpeaker(speaker.trim())
        setQuote('')
        setSpeaker('')
    }

    return (
        <>
            <h1>Exercise 03 - Printing Quotes</h1>
            <form onSubmit={handleSubmit}>
                <label htmlFor="speaker">Speaker: </label>
                <input 
                    id="speaker"
                    name="speaker"
                    value={speaker}
                    required
                    type='text'
                    onChange={(e) => setSpeaker(e.target.value)}
                    />

                <label htmlFor="quote">Quote: </label>
                <textarea 
                    id="quote"
                    name="quote"
                    value={quote}
                    required
                    onChange={(e) => setQuote(e.target.value)}
                    />
                <button type="submit" disabled={!quote.trim() || !speaker.trim()}>Submit</button>

            </form>
            {submittedQuote && submittedSpeaker && <p>{submittedSpeaker} says "{submittedQuote}".</p>}
        </>
    )
}

export default Exercise03