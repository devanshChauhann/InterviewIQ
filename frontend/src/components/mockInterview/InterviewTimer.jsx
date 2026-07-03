import { FiClock } from 'react-icons/fi'

function InterviewTimer({ remainingSeconds }) {
  const minutes = Math.floor(remainingSeconds / 60)
  const seconds = remainingSeconds % 60
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  return (
    <div className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-white/[0.06] bg-[#0F172A]/60 px-4 py-2 text-sm font-semibold text-white">
      <FiClock className="h-4 w-4 text-indigo-300" aria-hidden="true" />
      {formattedTime}
    </div>
  )
}

export default InterviewTimer
