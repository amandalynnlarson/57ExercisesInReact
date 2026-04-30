import React, {useState} from 'react'

type FormValues = {
    name: string
    adjective: string
    noun: string
    verb: string
    place: string
    animal: string
    number: string
    exclamation: string
}

function Exercise04() {
    const initialFormValues: FormValues = {
        name: '',
        adjective: '',
        noun: '',
        verb: '',
        place: '',
        animal: '',
        number: '',
        exclamation: ''
    }
    const [formValues, setFormValues] = useState<FormValues>(initialFormValues)
    const [submittedValues, setSubmittedValues] = useState<FormValues | null>(null)

    const response = submittedValues ? (
        <p>
            Once upon a time, a brave explorer named {submittedValues.name} discovered a {submittedValues.adjective} {submittedValues.noun} buried deep in the forests of {submittedValues.place}. "{submittedValues.exclamation}" they cried, as a wild {submittedValues.animal} {submittedValues.verb} out from behind a tree. Without hesitation, {submittedValues.name} grabbed the {submittedValues.noun} and ran {submittedValues.number} miles back to the village, where they were celebrated as the most {submittedValues.adjective} hero the land had ever known. The {submittedValues.animal}, meanwhile, opened a small bakery and lived happily ever after.
        </p>
    ) : null

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormValues((prev) => ({ ...prev, [name]: value }))
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSubmittedValues({
            name: formValues.name.trim(),
            adjective: formValues.adjective.trim(),
            noun: formValues.noun.trim(),
            verb: formValues.verb.trim(),
            place: formValues.place.trim(),
            animal: formValues.animal.trim(),
            number: formValues.number.trim(),
            exclamation: formValues.exclamation.trim()
        })
        setFormValues(initialFormValues)
    }

    return (
        <>
            <h1>Exercise 04 - Mad Lib</h1>
            <h2>The Great Adventure</h2>
            <p>Fill in the blanks, then reveal your story.</p>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">A person's name: </label>
                <input 
                    id='name'
                    name="name"
                    value={formValues.name}
                    required
                    type='text'
                    onChange={handleChange}
                    />

                <label htmlFor="adjective">An adjective: </label>
                <input 
                    id='adjective'
                    name="adjective"
                    value={formValues.adjective}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <label htmlFor="noun">A noun: </label>
                <input 
                    id='noun'
                    name="noun"
                    value={formValues.noun}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <label htmlFor="verb">A verb(past tense): </label>
                <input  
                    id='verb'
                    name="verb"
                    value={formValues.verb}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <label htmlFor="place">A place: </label>
                <input 
                    id='place'
                    name="place"
                    value={formValues.place}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <label htmlFor="animal">An animal: </label>
                <input 
                    id='animal'
                    name="animal"
                    value={formValues.animal}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <label htmlFor="number">A number: </label>
                <input                  
                    id='number'  
                    name="number"
                    value={formValues.number}
                    required
                    onChange={handleChange}
                />
                <label htmlFor="exclamation">An exclamation: </label>
                <input 
                    id='exclamation'
                    name="exclamation"
                    value={formValues.exclamation}
                    required
                    type='text'
                    onChange={handleChange}
                />
                <button type="submit">Submit</button>

            </form>
            <br/>
            {response}
        </>
    )
}

export default Exercise04