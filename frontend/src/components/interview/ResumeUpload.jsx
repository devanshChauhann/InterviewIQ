import { useRef, useState } from 'react'
import { FiFileText, FiUploadCloud } from 'react-icons/fi'

function ResumeUpload({ fileName, onFileSelect, uploadProgress = 0, parsedSkills = [], isUploading = false }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      onFileSelect(file)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    handleFile(event.dataTransfer.files?.[0])
  }

  return (
    <div>
      <div
        className={`rounded-lg border border-dashed p-6 text-center transition duration-200 ${
          isDragging
            ? 'border-indigo-400 bg-indigo-500/10'
            : 'border-white/[0.08] bg-[#0F172A]/50 hover:border-indigo-400/40 hover:bg-[#1E293B]'
        }`}
        onDragOver={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-200 ring-1 ring-white/10">
          <FiUploadCloud className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-sm font-semibold text-white">Drag and drop your resume</p>
        <p className="mt-2 text-sm text-slate-400">PDF only. Files are parsed to personalize questions.</p>
        <button
          type="button"
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg border border-white/[0.08] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-indigo-400/50 hover:bg-white/10"
          onClick={() => inputRef.current?.click()}
        >
          {isUploading ? 'Uploading...' : 'Browse PDF'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
      </div>

      {fileName && (
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
          <FiFileText className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="truncate">{fileName}</span>
        </div>
      )}
      {isUploading && (
        <div className="mt-4 h-2 rounded-full bg-[#111827]">
          <div
            className="h-2 rounded-full bg-indigo-500"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}
      {parsedSkills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {parsedSkills.map((skill) => (
            <span key={skill} className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-200">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default ResumeUpload
