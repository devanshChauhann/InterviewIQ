import { useEffect, useMemo, useState } from 'react'
import {
  FiAward,
  FiBell,
  FiClock,
  FiDownload,
  FiFlag,
  FiLock,
  FiRefreshCw,
  FiSettings,
  FiShield,
  FiStar,
  FiTarget,
  FiTrash2,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import PreferenceToggle from '../components/profile/PreferenceToggle'
import ProfileCard from '../components/profile/ProfileCard'
import ProfileStats from '../components/profile/ProfileStats'
import SettingsSection from '../components/profile/SettingsSection'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'
import { useToast } from '../hooks/useToast'
import analyticsService from '../services/analyticsService'

function Profile() {
  const { user, updateProfile } = useAuth()
  const { isDarkMode, toggleTheme } = useTheme()
  const toast = useToast()
  const [overview, setOverview] = useState(null)
  const [achievements, setAchievements] = useState([])
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    weeklyReports: true,
    reminders: false,
  })
  const [interviewPrefs, setInterviewPrefs] = useState({
    type: 'Technical',
    difficulty: 'Medium',
    duration: '20 Minutes',
  })

  useEffect(() => {
    async function loadProfileStats() {
      try {
        const [overviewData, achievementsData] = await Promise.all([
          analyticsService.getOverview(),
          analyticsService.getAchievements(),
        ])
        setOverview(overviewData.analytics)
        setAchievements(achievementsData.achievements || [])
      } catch (error) {
        toast.error(error.message || 'Unable to load profile analytics.')
      }
    }

    loadProfileStats()
  }, [toast])

  const stats = useMemo(
    () => [
      { label: 'Total Interviews', value: overview?.totalInterviews ?? 0, helper: 'Completed practice rounds', icon: FiTarget },
      { label: 'Average Score', value: `${overview?.averageScore ?? 0}%`, helper: 'Across completed interviews', icon: FiTrendingUp },
      { label: 'Practice Hours', value: `${overview?.practiceHours ?? 0}h`, helper: 'Estimated practice time', icon: FiClock },
      { label: 'Current Rank', value: overview?.bestScore ? `Best ${overview.bestScore}%` : 'N/A', helper: 'Best score achieved', icon: FiAward },
    ],
    [overview],
  )

  const togglePreference = (key) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }))
  }

  const updateInterviewPref = (key, value) => {
    setInterviewPrefs((current) => ({ ...current, [key]: value }))
  }

  const handleEditProfile = async () => {
    const nextName = window.prompt('Enter your full name', user?.name || '')

    if (!nextName || nextName.trim() === user?.name) return

    try {
      await updateProfile({ fullName: nextName.trim() })
      toast.success('Profile updated successfully.')
    } catch (error) {
      toast.error(error.message || 'Unable to update profile.')
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Navbar />

      <main className="relative overflow-hidden">

        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
          <ProfileCard user={user} onEditProfile={handleEditProfile} />

          <div className="mt-8">
            <ProfileStats stats={stats} />
          </div>

          <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_24rem]">
            <div className="space-y-8">
              <SettingsSection
                icon={FiBell}
                title="Preferences"
                description="Control how MockInterview AI keeps you updated."
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <PreferenceToggle
                    label="Email Notifications"
                    description="Receive important account and interview updates."
                    enabled={preferences.emailNotifications}
                    onChange={() => togglePreference('emailNotifications')}
                  />
                  <PreferenceToggle
                    label="Weekly Progress Reports"
                    description="Get a summary of scores and practice trends."
                    enabled={preferences.weeklyReports}
                    onChange={() => togglePreference('weeklyReports')}
                  />
                  <PreferenceToggle
                    label="Interview Reminders"
                    description="Remind me before planned practice sessions."
                    enabled={preferences.reminders}
                    onChange={() => togglePreference('reminders')}
                  />
                  <PreferenceToggle
                    label="Dark Mode"
                    description="Keep the premium dark interface enabled."
                    enabled={isDarkMode}
                    onChange={toggleTheme}
                  />
                </div>
              </SettingsSection>

              <SettingsSection
                icon={FiSettings}
                title="Interview Preferences"
                description="Set defaults for new mock interview sessions."
              >
                <div className="grid gap-4 md:grid-cols-3">
                  <SelectField
                    label="Interview Type"
                    value={interviewPrefs.type}
                    options={['Technical', 'HR', 'Behavioral', 'Mixed']}
                    onChange={(value) => updateInterviewPref('type', value)}
                  />
                  <SelectField
                    label="Difficulty"
                    value={interviewPrefs.difficulty}
                    options={['Easy', 'Medium', 'Hard']}
                    onChange={(value) => updateInterviewPref('difficulty', value)}
                  />
                  <SelectField
                    label="Duration"
                    value={interviewPrefs.duration}
                    options={['10 Minutes', '20 Minutes', '30 Minutes', '45 Minutes']}
                    onChange={(value) => updateInterviewPref('duration', value)}
                  />
                </div>
              </SettingsSection>

              <SettingsSection
                icon={FiShield}
                title="Account Actions"
                description="Manage account security and data controls."
              >
                <div className="grid gap-3 md:grid-cols-3">
                  <ActionButton icon={FiLock} label="Change Password" />
                  <ActionButton icon={FiDownload} label="Export Data" />
                  <ActionButton icon={FiTrash2} label="Delete Account" danger />
                </div>
              </SettingsSection>
            </div>

            <aside className="space-y-8">
              <SettingsSection icon={FiAward} title="Achievements">
                <div className="space-y-3">
                  {(achievements.length ? achievements : ['No achievements yet']).map((label) => {
                    const iconMap = {
                      'Interview Master': FiStar,
                      'Top Performer': FiAward,
                      'Consistent Learner': FiRefreshCw,
                      'Fast Responder': FiZap,
                      'First Interview': FiAward,
                    }
                    const BadgeIcon = iconMap[label] || FiAward
                    return (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400/10 text-amber-200 ring-1 ring-amber-300/20">
                        <BadgeIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-semibold text-white">{label}</span>
                    </div>
                  )})}
                </div>
              </SettingsSection>

              <SettingsSection icon={FiFlag} title="Recent Activity">
                <div className="space-y-4">
                  <ActivityItem label="Last Interview Date" value="15 Jun 2026" />
                  <ActivityItem label="Last Score" value="86%" />
                  <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Recently Practiced Skills
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {['React', 'DSA', 'System Design'].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SettingsSection>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

function SelectField({ label, value, options, onChange }) {
  return (
    <label>
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <select
        value={value}
        className="mt-2 min-h-11 w-full rounded-lg border border-white/[0.06] bg-[#0F172A]/70 px-4 py-2 text-sm text-white outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30"
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function ActionButton({ icon: Icon, label, danger = false }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5 ${
        danger
          ? 'border-rose-300/20 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15'
          : 'border-white/[0.08] bg-white/5 text-white hover:border-indigo-400/50 hover:bg-white/10'
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  )
}

function ActivityItem({ label, value }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  )
}

export default Profile

