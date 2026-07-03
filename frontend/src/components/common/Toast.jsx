import { useCallback, useMemo, useState } from 'react'
import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'
import { ToastContext } from '../../hooks/useToast'

const icons = {
  success: FiCheckCircle,
  error: FiAlertCircle,
  warning: FiAlertTriangle,
  info: FiInfo,
}

const tones = {
  success: 'border-emerald-300/20 bg-emerald-400/10 text-emerald-200',
  error: 'border-rose-300/20 bg-rose-400/10 text-rose-200',
  warning: 'border-amber-300/20 bg-amber-400/10 text-amber-200',
  info: 'border-indigo-400/20 bg-indigo-500/10 text-indigo-200',
}

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const notify = useCallback(
    ({ type = 'info', title, message, duration = 3500 }) => {
      const id = window.crypto?.randomUUID?.() || String(Date.now())
      const toast = { id, type, title, message }

      setToasts((current) => [...current, toast])
      window.setTimeout(() => dismissToast(id), duration)
      return id
    },
    [dismissToast],
  )

  const value = useMemo(
    () => ({
      notify,
      success: (message, title = 'Success') => notify({ type: 'success', title, message }),
      error: (message, title = 'Error') => notify({ type: 'error', title, message }),
      warning: (message, title = 'Warning') => notify({ type: 'warning', title, message }),
      info: (message, title = 'Info') => notify({ type: 'info', title, message }),
    }),
    [notify],
  )

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[80] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3" aria-live="polite">
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || FiInfo

          return (
            <section
              key={toast.id}
              className={`rounded-lg border p-4 shadow-2xl shadow-black/30 backdrop-blur-xl ${tones[toast.type] || tones.info}`}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-white">{toast.title}</h2>
                  {toast.message && <p className="mt-1 text-sm leading-5 text-slate-200">{toast.message}</p>}
                </div>
                <button
                  type="button"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  aria-label="Dismiss notification"
                  onClick={() => dismissToast(toast.id)}
                >
                  <FiX className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider
