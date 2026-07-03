import { useEffect, useRef } from 'react'
import { FiCheckCircle } from 'react-icons/fi'

function AnswerInput({ value, onChange, saved }) {
  const textareaRef = useRef(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = 'auto'
    textarea.style.height = `${textarea.scrollHeight}px`
  }, [value])

  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-5 shadow-xl shadow-black/15 backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-4">
        <label htmlFor="answer" className="text-sm font-semibold text-white">
          Your Answer
        </label>
        <span className="text-xs text-slate-500">{value.length} characters</span>
      </div>
      <textarea
        ref={textareaRef}
        id="answer"
        value={value}
        rows={8}
        placeholder="Type your answer here..."
        className="min-h-56 w-full resize-none rounded-lg border border-white/[0.06] bg-[#0F172A]/70 px-4 py-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
        onChange={(event) => onChange(event.target.value)}
      />
      <div className="mt-3 min-h-6">
        {saved && (
          <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
            <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
            Answer Saved
          </p>
        )}
      </div>
    </section>
  )
}

export default AnswerInput
