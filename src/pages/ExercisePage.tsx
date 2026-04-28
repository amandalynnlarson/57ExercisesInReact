import { useParams } from 'react-router-dom'

import Exercise01 from './exercise-01'
import Exercise02 from './exercise-02'

const exerciseComponents: Record<string, React.ComponentType> = {
  '01': Exercise01,
  '02': Exercise02,
}

function ExercisePage() {
  const params = useParams<{ exerciseId: string }>()
  const exerciseId = params.exerciseId ?? ''
  const ExerciseComponent = exerciseComponents[exerciseId]

  if (!ExerciseComponent) {
    return <p>Exercise {exerciseId || 'unknown'} not found.</p>
  }

  return <ExerciseComponent />
}

export default ExercisePage
