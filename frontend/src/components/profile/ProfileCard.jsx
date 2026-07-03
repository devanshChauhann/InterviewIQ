import { FiEdit3, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'

function ProfileCard({ user, onEditProfile }) {
  const details = [
    { label: 'Email', value: user.email, icon: FiMail },
    { label: 'Phone', value: user.phone, icon: FiPhone },
    { label: 'Location', value: user.location, icon: FiMapPin },
    { label: 'LinkedIn', value: user.linkedin, icon: FiLinkedin },
    { label: 'GitHub', value: user.github, icon: FiGithub },
  ]

  return (
    <section className="rounded-lg border border-white/[0.06] bg-[#1E293B] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-2xl font-bold text-white shadow-lg shadow-black/20">
            {user.initials}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
              Profile
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">{user.name}</h1>
            <p className="mt-2 text-sm text-slate-400">{user.email}</p>
            <p className="mt-1 text-sm text-slate-500">Joined {user.joinDate}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-indigo-600"
        >
          <FiEdit3 className="h-4 w-4" aria-hidden="true" />
          Edit Profile
        </button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Field label="Name" value={user.name} />
        {details.map((detail) => (
          <Field key={detail.label} {...detail} />
        ))}
      </div>
    </section>
  )
}

function Field({ label, value, icon: Icon }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-[#0F172A]/50 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
        {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
        {label}
      </div>
      <p className="mt-2 truncate text-sm font-medium text-white">{value}</p>
    </div>
  )
}

export default ProfileCard


