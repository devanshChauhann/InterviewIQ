import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FiBriefcase,
  FiChevronDown,
  FiClock,
  FiLayers,
  FiSearch,
  FiSettings,
  FiSliders,
  FiTarget,
} from 'react-icons/fi'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ResumeUpload from '../components/interview/ResumeUpload'
import SetupCard from '../components/interview/SetupCard'
import SkillChip from '../components/interview/SkillChip'
import SummaryCard from '../components/interview/SummaryCard'
import { useInterview } from '../hooks/useInterview'
import { useToast } from '../hooks/useToast'
import resumeService from '../services/resumeService'

const roles = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Java Developer',
  'Python Developer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
]

const experienceLevels = ['Fresher', '1-2 Years', '3-5 Years', '5+ Years']
const interviewTypes = ['Technical', 'HR', 'Behavioral', 'Mixed']
const difficultyLevels = ['Easy', 'Medium', 'Hard']
const skills = ['Java', 'Python', 'React', 'Node.js', 'MongoDB', 'SQL', 'DSA', 'OOP', 'System Design']
const durations = ['10 Minutes', '20 Minutes', '30 Minutes', '45 Minutes']

export default function InterviewSetup() {
  const navigate = useNavigate()
  const { startInterview } = useInterview()
  const toast = useToast()
  const [form, setForm] = useState({
    role: '',
    roleSearch: '',
    experience: 'Fresher',
    type: '',
    difficulty: 'Medium',
    skills: [],
    resumeFile: '',
    resumeId: '',
    parsedSkills: [],
    questionsCount: 10,
    duration: '20 Minutes',
  })
  const [isRoleOpen, setIsRoleOpen] = useState(false)
  const [errors, setErrors] = useState({})
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isStarting, setIsStarting] = useState(false)

  const filteredRoles = useMemo(
    () => roles.filter((role) => role.toLowerCase().includes(form.roleSearch.toLowerCase())),
    [form.roleSearch],
  )

  const setField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  const toggleSkill = (skill) => {
    setForm((current) => {
      const selected = current.skills.includes(skill)
        ? current.skills.filter((item) => item !== skill)
        : [...current.skills, skill]

      return { ...current, skills: selected }
    })
    setErrors((current) => {
      const next = { ...current }
      delete next.skills
      return next
    })
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.role) nextErrors.role = 'Select a job role.'
    if (!form.type) nextErrors.type = 'Select an interview type.'
    if (form.skills.length === 0) nextErrors.skills = 'Select at least one skill.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleResumeSelect = async (file) => {
    setField('resumeFile', file.name)
    setIsUploading(true)
    setUploadProgress(0)

    try {
      const data = await resumeService.uploadResume(file, (event) => {
        if (event.total) {
          setUploadProgress(Math.round((event.loaded * 100) / event.total))
        }
      })
      setField('resumeId', data.resumeId)
      setField('parsedSkills', data.skills || [])
      if (data.skills?.length) {
        setField('skills', [...new Set([...form.skills, ...data.skills])])
      }
      toast.success('Resume uploaded and parsed.')
    } catch (error) {
      toast.error(error.message || 'Resume upload failed.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleStart = async () => {
    if (!validate()) return
    if (!form.resumeId) {
      setErrors((current) => ({ ...current, resumeId: 'Upload a resume before starting.' }))
      toast.warning('Please upload a resume first.')
      return
    }

    setIsStarting(true)
    try {
      await startInterview({
        selectedRole: form.role,
        experienceLevel: form.experience,
        interviewType: form.type,
        difficulty: form.difficulty,
        skills: form.skills,
        resume: form.resumeFile,
        resumeId: form.resumeId,
        questionCount: form.questionsCount,
      })
      toast.success('Interview generated.')
      navigate('/mock-interview')
    } catch (error) {
      toast.error(error.message || 'Interview generation failed.')
    } finally {
      setIsStarting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <section className="mb-8 rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Interview Setup
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
              Configure your AI mock interview
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400 md:text-base">
              Choose the role, skills, difficulty, and session format. Your summary
              updates live before you begin.
            </p>
          </section>

          <div className="grid gap-8 xl:grid-cols-[1fr_24rem]">
            <div className="space-y-6">
              <SetupCard
                icon={FiBriefcase}
                title="Job Role Selection"
                description="Search and select the role you want to practice for."
              >
                <div className="relative">
                  <button
                    type="button"
                    className={`flex min-h-12 w-full items-center justify-between rounded-lg border bg-[#0F172A]/70 px-4 py-3 text-left text-sm text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-400/30 ${
                      errors.role ? 'border-rose-400/70' : 'border-white/[0.06] hover:border-indigo-400/40'
                    }`}
                    onClick={() => setIsRoleOpen((value) => !value)}
                  >
                    <span>{form.role || 'Select job role'}</span>
                    <FiChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </button>

                  {isRoleOpen && (
                    <div className="absolute z-20 mt-2 w-full rounded-lg border border-white/[0.06] bg-[#0F172A] p-3 shadow-2xl shadow-black/40">
                      <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                        <input
                          type="text"
                          value={form.roleSearch}
                          onChange={(event) => setField('roleSearch', event.target.value)}
                          placeholder="Search roles..."
                          className="w-full rounded-lg border border-white/[0.06] bg-[#1E293B] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
                        />
                      </div>
                      <div className="mt-3 max-h-60 overflow-auto">
                        {filteredRoles.map((role) => (
                          <button
                            key={role}
                            type="button"
                            className="block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                            onClick={() => {
                              setField('role', role)
                              setField('roleSearch', '')
                              setIsRoleOpen(false)
                            }}
                          >
                            {role}
                          </button>
                        ))}
                        {filteredRoles.length === 0 && (
                          <p className="px-3 py-2 text-sm text-slate-500">No roles found.</p>
                        )}
                      </div>
                    </div>
                  )}
                  {errors.role && <p className="mt-2 text-sm text-rose-300">{errors.role}</p>}
                </div>
              </SetupCard>

              <div className="grid gap-6 lg:grid-cols-2">
                <SetupCard icon={FiLayers} title="Experience Level">
                  <OptionGrid
                    options={experienceLevels}
                    selected={form.experience}
                    onSelect={(value) => setField('experience', value)}
                  />
                </SetupCard>

                <SetupCard icon={FiSettings} title="Interview Type">
                  <OptionGrid
                    options={interviewTypes}
                    selected={form.type}
                    error={errors.type}
                    onSelect={(value) => setField('type', value)}
                  />
                </SetupCard>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <SetupCard icon={FiTarget} title="Difficulty Level">
                  <OptionGrid
                    options={difficultyLevels}
                    selected={form.difficulty}
                    onSelect={(value) => setField('difficulty', value)}
                  />
                </SetupCard>

                <SetupCard icon={FiClock} title="Interview Duration">
                  <OptionGrid
                    options={durations}
                    selected={form.duration}
                    onSelect={(value) => setField('duration', value)}
                  />
                </SetupCard>
              </div>

              <SetupCard
                icon={FiSliders}
                title="Skills Selection"
                description="Select all skills you want the AI interviewer to focus on."
              >
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <SkillChip
                      key={skill}
                      label={skill}
                      selected={form.skills.includes(skill)}
                      onClick={() => toggleSkill(skill)}
                    />
                  ))}
                </div>
                {errors.skills && <p className="mt-3 text-sm text-rose-300">{errors.skills}</p>}
              </SetupCard>

              <div className="grid gap-6 lg:grid-cols-2">
                <SetupCard
                  icon={FiSliders}
                  title="Number of Questions"
                  description="Choose how many questions the session should include."
                >
                  <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-400">Questions</span>
                      <span className="text-2xl font-bold text-white">{form.questionsCount}</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="20"
                      value={form.questionsCount}
                      onChange={(event) => setField('questionsCount', Number(event.target.value))}
                      className="mt-5 w-full accent-indigo-500"
                    />
                    <div className="mt-2 flex justify-between text-xs text-slate-500">
                      <span>5</span>
                      <span>20</span>
                    </div>
                  </div>
                </SetupCard>

                <SetupCard
                  icon={FiBriefcase}
                  title="Resume Upload"
                  description="Add a resume to personalize prompts. PDF only."
                >
                  <ResumeUpload
                    fileName={form.resumeFile}
                    onFileSelect={handleResumeSelect}
                    uploadProgress={uploadProgress}
                    parsedSkills={form.parsedSkills}
                    isUploading={isUploading}
                  />
                  {errors.resumeId && <p className="mt-3 text-sm text-rose-300">{errors.resumeId}</p>}
                </SetupCard>
              </div>
            </div>

            <SummaryCard summary={form} errors={errors} onStart={handleStart} isStarting={isStarting} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function OptionGrid({ options, selected, onSelect, error }) {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 ${
              selected === option
                ? 'border-indigo-400/50 bg-indigo-500/15 text-indigo-100 shadow-lg shadow-black/20'
                : 'border-white/[0.06] bg-[#0F172A]/60 text-slate-300 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-[#1E293B]'
            }`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
    </div>
  )
}
