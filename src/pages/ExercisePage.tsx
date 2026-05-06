import { useParams } from 'react-router-dom'

import Exercise01 from './exercise-01'
import Exercise02 from './exercise-02'
import Exercise03 from './exercise-03'
import Exercise04 from './exercise-04'
import Exercise05 from './exercise-05'
import Exercise06 from './exercise-06'

const exerciseComponents: Record<string, React.ComponentType> = {
  '01': Exercise01,
  '02': Exercise02,
  '03': Exercise03,
  '04': Exercise04,
  '05': Exercise05,
  '06': Exercise06,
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
