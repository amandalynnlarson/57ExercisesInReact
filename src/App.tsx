import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ExercisePage from './pages/ExercisePage'

const exercises = [
  { number: '01', title: 'Saying Hello' },
  { number: '02', title: 'Second Exercise' },
  { number: '03', title: 'Printing Quotes' },
  { number: '04', title: 'Mad Lib' },
  { number: '05', title: 'Simple Math' },
  { number: '06', title: 'Retirement Calculator' },
]

function Home() {
  return (
    <div>
      <h1>Welcome!</h1>
      <h2>57 Exercises — React + TypeScript</h2>
      <ul>
        {exercises.map((ex) => (
          <li key={ex.number}>
            <Link to={`/exercise/${ex.number}`}>
              {ex.number} — {ex.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exercise/:exerciseId" element={<ExercisePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App