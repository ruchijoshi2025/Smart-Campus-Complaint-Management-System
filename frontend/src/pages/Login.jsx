import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react'

const DEMO_USERS = [
  { label: 'Student', name: 'Purva Ghanam Joshi', email: 'purva@gpambad.ac.in', role: 'student' },
  { label: 'Admin', name: 'Central Admin', email: 'admin@gpambad.ac.in', role: 'admin' },
  { label: 'Dept Head', name: 'Prof. J. V. Patil', email: 'hod.it@gpambad.ac.in', role: 'head' },
  { label: 'Staff', name: 'Rohan Kulkarni', email: 'staff.it@gpambad.ac.in', role: 'staff' },
]

export default function Login({ isOpen = true, onClose, onAuthSuccess }) {
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleClose = () => {
    if (typeof onClose === 'function') {
      onClose()
    } else if (window.location.pathname === '/login') {
      window.history.back()
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter email and password.')
      return
    }

    onAuthSuccess?.({
      name: 'Purva Ghansham Joshi',
      email: email.trim(),
      role,
    })
    handleClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="login-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-md"
        >
          <motion.div
            key="login-card"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden grid md:grid-cols-2"
          >
            <div className="p-7 bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/45 flex items-center justify-center font-extrabold">
                  GP
                </div>
                <h2 className="text-2xl font-extrabold mt-4 leading-tight">
                  Smart Campus Login
                </h2>
                <p className="text-indigo-100 text-xs mt-2 leading-relaxed">
                  Government Polytechnic Ambad — Sign in to report and track campus issues.
                </p>
              </div>

              <div className="pt-4 border-t border-green-500/50 text-xs text-green-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Role-Based Access</span>
              </div>
            </div>

            <div className="p-7 relative">
              <button
                type="button"
                onClick={handleClose}
                className="absolute top-5 right-5 text-stone-400 hover:text-stone-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-xl font-extrabold text-stone-900">Welcome back</h3>
              <p className="text-xs text-stone-500 mt-1">Enter your college credentials</p>

              {error && (
                <div className="mt-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-sm font-semibold text-stone-800 outline-none focus:border-indigo-600"
                >
                  <option value="student">Student</option>
                  <option value="admin">Central Admin</option>
                  <option value="head">Department Head</option>
                  <option value="staff">Maintenance Staff</option>
                </select>

                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    placeholder="student@gpambad.ac.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-indigo-600"
                  />
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-indigo-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
                >
                  Sign In <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-4 pt-3 border-t border-stone-100 grid grid-cols-2 gap-1.5">
                {DEMO_USERS.map((demo) => (
                  <button
                    key={demo.role}
                    type="button"
                    onClick={() => {
                      onAuthSuccess?.(demo);
                      handleClose();
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-stone-200 hover:border-indigo-500 hover:bg-indigo-50/60 text-xs font-semibold text-stone-700 text-left cursor-pointer"
                  >
                    {demo.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}