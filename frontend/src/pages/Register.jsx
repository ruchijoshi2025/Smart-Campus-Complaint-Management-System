import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  User,
  Mail,
  Phone,
  Lock,
  Hash,
  Building2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react'

const DEPARTMENTS = [
  'Information Technology',
  'Computer Engineering',
  'Electronics & Telecommunication',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
]

function getPasswordStrength(password) {
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { label: 'Weak', bars: 1, color: 'bg-rose-500', text: 'text-rose-600' }
  if (score === 2) return { label: 'Fair', bars: 2, color: 'bg-amber-500', text: 'text-amber-600' }
  if (score === 3) return { label: 'Good', bars: 3, color: 'bg-indigo-600', text: 'text-indigo-600' }
  return { label: 'Strong', bars: 4, color: 'bg-emerald-600', text: 'text-emerald-700' }
}

export default function Register({
  isOpen = true,
  onClose,
  onSwitchToLogin,
  onAuthSuccess,
}) {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: '',
    rollNo: '',
    department: DEPARTMENTS[0],
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: true,
  })
  const [error, setError] = useState('')
  const [submittedUser, setSubmittedUser] = useState(null)

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password])

  const handleClose = () => {
    setError('')
    setSubmittedUser(null)
    if (typeof onClose === 'function') {
      onClose()
    } else if (window.location.pathname === '/register') {
      navigate('/')
    }
  }

  const handleGoToLogin = () => {
    setError('')
    setSubmittedUser(null)
    if (typeof onSwitchToLogin === 'function') {
      onClose?.()
      onSwitchToLogin()
    } else {
      navigate('/login')
    }
  }

  useEffect(() => {
    if (!isOpen) return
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

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.fullName.trim() || !form.rollNo.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in your name, roll number, email, and mobile number.')
      return
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Password and confirm password do not match.')
      return
    }

    if (!form.acceptTerms) {
      setError('Please accept the campus portal guidelines to continue.')
      return
    }

    const newUser = {
      name: form.fullName.trim(),
      rollNo: form.rollNo.trim(),
      department: form.department,
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      role: 'student',
    }

    setSubmittedUser(newUser)

    if (typeof onAuthSuccess === 'function') {
      onAuthSuccess(newUser)
      onClose?.()
    } else {
      localStorage.setItem('campusUser', JSON.stringify(newUser))
      navigate('/student-dashboard', { state: { user: newUser } })
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="register-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            key="register-card"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl my-auto bg-[#FAF8F5] rounded-3xl shadow-2xl border border-stone-200 overflow-hidden grid lg:grid-cols-12"
          >
            {/* Left Editorial Showcase */}
            <div className="lg:col-span-5 p-7 md:p-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                  GP Ambad • 2026–27
                </div>

                <h2 className="text-3xl font-extrabold mt-5 leading-tight">
                  Join the Smart Campus Portal
                </h2>
                <p className="text-indigo-100 text-xs mt-3 leading-relaxed">
                  Create your student profile once to raise lab, electrical, water, or infrastructure tickets with instant tracking IDs.
                </p>

                <div className="mt-7 space-y-3 text-xs">
                  <div className="flex items-start gap-2.5 bg-white/10 rounded-2xl p-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <span>Unique ticket IDs routed directly to department heads</span>
                  </div>
                  <div className="flex items-start gap-2.5 bg-white/10 rounded-2xl p-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <span>Live status updates from assignment to resolution note</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-white/20 text-[11px] text-indigo-100 flex items-center justify-between">
                <span>Dept. of Information Technology</span>
                <span className="p-1 font-semibold bg-white/20 rounded-xl text-white">Student Access</span>
              </div>
            </div>

            {/* Right Form Area */}
            <div className="lg:col-span-7 p-7 md:p-8 bg-white relative">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close registration modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-stone-200 text-stone-500 hover:text-stone-900 hover:bg-stone-100 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {submittedUser ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-stone-900">
                    Account Created
                  </h3>
                  <p className="text-sm text-stone-600 max-w-md mx-auto">
                    Welcome, <span className="font-bold text-stone-900">{submittedUser.name}</span> ({submittedUser.department}). Your student account is ready for campus complaints.
                  </p>
                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/student-dashboard', { state: { user: submittedUser } })}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Continue to Portal
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="pr-10">
                    <h3 className="text-2xl font-extrabold text-stone-900">
                      Create Student Account
                    </h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Already registered?{' '}
                      <button
                        type="button"
                        onClick={handleGoToLogin}
                        className="font-bold text-indigo-600 hover:underline cursor-pointer"
                      >
                        Sign in instead
                      </button>
                    </p>
                  </div>

                  {error && (
                    <div className="mt-4 p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2 relative">
                        <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          placeholder="Full name"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                        />
                      </div>

                      <div className="relative">
                        <Hash className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <input
                          type="text"
                          placeholder="Roll No."
                          value={form.rollNo}
                          onChange={(e) => updateField('rollNo', e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <select
                          value={form.department}
                          onChange={(e) => updateField('department', e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm font-medium text-stone-800 outline-none focus:bg-white focus:border-indigo-600"
                        >
                          {DEPARTMENTS.map((dept) => (
                            <option key={dept} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="relative">
                        <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <input
                          type="tel"
                          placeholder="10-digit mobile number"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        placeholder="College email (e.g., student@gpambad.ac.in)"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="relative">
                        <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <input
                          type="password"
                          placeholder="Create password"
                          value={form.password}
                          onChange={(e) => updateField('password', e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                        />
                      </div>

                      <div className="relative">
                        <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                        <input
                          type="password"
                          placeholder="Confirm password"
                          value={form.confirmPassword}
                          onChange={(e) => updateField('confirmPassword', e.target.value)}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50/60 text-sm outline-none focus:bg-white focus:border-indigo-600"
                        />
                      </div>
                    </div>

                    {/* Password Meter */}
                    {form.password && (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((idx) => (
                            <div
                              key={idx}
                              className={`h-1.5 rounded-full transition-all ${
                                idx <= strength.bars ? strength.color : 'bg-stone-200'
                              }`}
                            />
                          ))}
                        </div>
                        <p className={`text-[11px] font-semibold ${strength.text}`}>
                          Password strength: {strength.label}
                        </p>
                      </div>
                    )}

                    <label className="flex items-start gap-2.5 pt-1 text-xs text-stone-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.acceptTerms}
                        onChange={(e) => updateField('acceptTerms', e.target.checked)}
                        className="mt-0.5 rounded border-stone-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <span>
                        I agree to submit genuine campus complaints under GP Ambad portal rules.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="w-full py-3 mt-1 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300 text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Create Account
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}