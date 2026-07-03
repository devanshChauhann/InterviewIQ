function QuestionCard({ question, index }) {
  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-xl shadow-black/15 backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
        Question {index + 1}
      </p>
      <h2 className="mt-4 text-2xl font-bold leading-snug text-white md:text-3xl">
        {question.text}
      </h2>
      <p className="mt-4 text-sm leading-6 text-slate-400">
        Answer clearly with examples, tradeoffs, and relevant project experience where possible.
      </p>
    </section>
  )
}

export default QuestionCard
