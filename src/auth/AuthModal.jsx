import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Apple, Btn, Google, Icon, Overlay } from '../ui.jsx'
import { useStore } from '../store.jsx'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
const strongPw = (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) && /[^A-Za-z0-9]/.test(v)
const TAKEN = ['aanya', 'admin', 'creator', 'karina']
const CORRECT_PASSWORD = 'Password@123'
const CORRECT_OTP = '123456'
const fmtPhone = (d) => `+91 ${d.slice(0, 5)} ${d.slice(5)}`

const input = 'h-14 w-full rounded-lg border bg-white px-4 text-[16px] text-text placeholder:text-quiet outline-none transition-colors focus:border-ink'

function Card({ width = 560, children }) {
  return (
    <div className="anim-pop relative w-full rounded-[28px] border border-line bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)]" style={{ maxWidth: width }} role="dialog" aria-modal="true">
      {children}
    </div>
  )
}

function Back({ onClick }) {
  return (
    <button onClick={onClick} aria-label="Back" className="mb-6 text-quiet hover:text-ink">
      <Icon name="back" size={16} />
    </button>
  )
}

function Recap({ value, onEdit }) {
  return (
    <div className="mb-8 flex h-14 items-center justify-between rounded-lg bg-sand px-4 text-[16px] text-text">
      <span className="truncate">{value}</span>
      <button onClick={onEdit} className="ml-3 font-semibold text-ink">Edit</button>
    </div>
  )
}

function FieldError({ children }) {
  return (
    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#d92d2d]" role="alert">
      <Icon name="warn" size={13} />
      {children}
    </p>
  )
}

function PasswordField({ value, onChange, placeholder, error, onEnter }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onEnter?.()}
        placeholder={placeholder}
        autoFocus
        className={`${input} pr-12 ${error ? 'border-[#d92d2d]' : 'border-line'}`}
      />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-4 top-1/2 -translate-y-1/2 text-ink">
        <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
      </button>
    </div>
  )
}

function Heading({ title, sub }) {
  return (
    <>
      <h2 className="text-[17px] font-medium text-text">{title}</h2>
      {sub && <p className="mt-2 text-[15px] text-muted">{sub}</p>}
    </>
  )
}

export default function AuthModal({ onClose }) {
  const navigate = useNavigate()
  const { setUser, accounts, register } = useStore()
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [pwError, setPwError] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [otpError, setOtpError] = useState('')
  const [seconds, setSeconds] = useState(30)
  const [identity, setIdentity] = useState(null)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [username, setUsername] = useState('')
  const [usernameTouched, setUsernameTouched] = useState(false)
  const [usernameError, setUsernameError] = useState('')
  const [avatar, setAvatar] = useState(null)
  const [avatarError, setAvatarError] = useState('')
  const [cropSrc, setCropSrc] = useState(null)
  const otpRefs = useRef([])

  useEffect(() => {
    if (step !== 'otp') return
    setSeconds(30)
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [step])

  const isNewEmail = (v) => !accounts[v.trim().toLowerCase()] && /new/i.test(v)

  const submitEmail = () => {
    if (!emailOk(email)) return setEmailError('Enter a valid email address, like you@email.com.')
    setEmailError('')
    setPassword('')
    setPwError('')
    setStep(isNewEmail(email) ? 'create' : 'password')
  }

  const finishLogin = (key, fallback) => {
    const existing = accounts[key] || fallback
    setUser(existing)
    navigate('/dashboard')
  }

  const submitPassword = () => {
    if (password !== CORRECT_PASSWORD && !(accounts[email.trim().toLowerCase()]?.password === password)) {
      return setPwError('Incorrect password. Try again or reset it.')
    }
    const key = email.trim().toLowerCase()
    finishLogin(key, { email: key, firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya', avatar: null })
  }

  const submitCreate = () => {
    if (!strongPw(password)) return setPwError('Password must be 8+ characters and include a letter, a number, and a symbol.')
    setPwError('')
    setIdentity({ key: email.trim().toLowerCase(), email: email.trim().toLowerCase(), password })
    setStep('profile')
  }

  const sendCode = () => {
    setOtp(['', '', '', '', '', ''])
    setOtpError('')
    setStep('otp')
  }

  const verifyOtp = () => {
    if (otp.join('') !== CORRECT_OTP) return setOtpError("That code isn't right. Check the SMS and try again.")
    const key = `tel:${phone}`
    if (accounts[key]) return finishLogin(key)
    setIdentity({ key, phone })
    setStep('profile')
  }

  const social = (provider) => {
    const key = `${provider}:aanya@example.com`
    if (accounts[key]) return finishLogin(key)
    setIdentity({ key, email: 'aanya@example.com' })
    setFirst('Aanya')
    setLast('Kapoor')
    setStep('profile')
  }

  const suggestions = useMemo(() => {
    const f = first.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
    const l = last.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
    return [l ? `${f}.${l}` : `${f}.creates`, `${f}_${l ? l[0] : 'k'}`, `its${f}`].filter((s) => s.length > 2 && !TAKEN.includes(s))
  }, [first, last])

  const onFirst = (v) => {
    setFirst(v)
    if (!usernameTouched) setUsername(v.trim().toLowerCase().replace(/[^a-z0-9._]/g, ''))
  }

  const pickFile = (file) => {
    if (!file) return
    setAvatarError('')
    if (!/^image\/(png|jpe?g)$/.test(file.type)) return setAvatarError('This file type isn’t supported. Please use a PNG or JPG image.')
    if (file.size > 5 * 1024 * 1024) return setAvatarError('This file is too large. Please use a PNG or JPG under 5MB.')
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      if (img.naturalWidth < 300 || img.naturalHeight < 300) {
        URL.revokeObjectURL(url)
        return setAvatarError('Upload failed. Your image needs to be at least 300 × 300px.')
      }
      setCropSrc(url)
    }
    img.onerror = () => setAvatarError('Upload failed. We couldn’t read that image, try another one.')
    img.src = url
  }

  const submitProfile = () => {
    const name = username.trim().toLowerCase()
    if (!/^[a-z0-9._]{3,30}$/.test(name)) return setUsernameError('Use 3–30 letters, numbers, dots or underscores.')
    if (TAKEN.includes(name)) return setUsernameError('This username is already taken.')
    const data = { ...identity, firstName: first.trim(), lastName: last.trim(), username: name, avatar }
    register(identity.key, data)
    if (identity.email) register(identity.email, data)
    setUser(data)
    navigate('/welcome')
  }

  const profileReady = first.trim() && last.trim() && username.trim()
  const subLabel = phone ? fmtPhone(phone) : ''

  let body = null

  if (step === 'email' || step === 'phone') {
    const isEmail = step === 'email'
    body = (
      <Card>
        <div className="p-12">
          <div className="mx-auto h-[72px] w-[72px] rounded-full" style={{ background: 'repeating-conic-gradient(#e9e9ec 0% 25%, #f7f7f9 0% 50%) 50% / 12px 12px' }} />
          <h2 className="mt-6 text-center text-[20px] font-semibold text-text">Welcome to Creators.app</h2>
          <p className="mt-1 text-center text-[15px] text-muted">Please sign in or sign up below.</p>
          <div className="mt-8 flex items-center justify-between text-[15px]">
            <label htmlFor="id-field" className="font-semibold text-text">{isEmail ? 'Email' : 'Mobile number'}</label>
            <button onClick={() => { setEmailError(''); setStep(isEmail ? 'phone' : 'email') }} className="flex items-center gap-1.5 font-medium text-muted hover:text-ink">
              <Icon name={isEmail ? 'phone' : 'mail'} size={14} />
              {isEmail ? 'Use Mobile Number' : 'Use Email'}
            </button>
          </div>
          {isEmail ? (
            <>
              <input id="id-field" autoFocus type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEmailError('') }} onKeyDown={(e) => e.key === 'Enter' && email && submitEmail()} placeholder="you@email.com" className={`${input} mt-4 ${emailError ? 'border-[#d92d2d]' : 'border-line'}`} />
              {emailError && <FieldError>{emailError}</FieldError>}
              <Btn onClick={submitEmail} disabled={!email.trim()} className="mt-6 h-12 w-full text-[15px]">Continue with Email</Btn>
            </>
          ) : (
            <>
              <div className="relative mt-4">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[16px] text-text">+91</span>
                <input id="id-field" autoFocus inputMode="numeric" value={phone.replace(/(\d{5})(\d{0,5})/, '$1 $2').trim()} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} onKeyDown={(e) => e.key === 'Enter' && phone.length === 10 && sendCode()} placeholder="00000 00000" className={`${input} border-line pl-14`} />
              </div>
              <Btn onClick={sendCode} disabled={phone.length !== 10} className="mt-6 h-12 w-full text-[15px]">Send Code</Btn>
            </>
          )}
          <div className="-mx-12 mb-0 mt-8 border-t border-[#efeef1]" />
          <div className="mt-8 space-y-3">
            <button onClick={() => social('google')} className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-lg border border-line bg-[#fbfbfa] text-[15px] font-medium text-text hover:bg-white">
              <Google size={20} /> Sign in with Google
            </button>
            <button onClick={() => social('apple')} className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-lg border border-line bg-[#fbfbfa] text-[15px] font-medium text-text hover:bg-white">
              <Apple size={20} /> Sign in with Apple
            </button>
          </div>
        </div>
      </Card>
    )
  }

  if (step === 'password') {
    body = (
      <Card>
        <div className="p-12">
          <Back onClick={() => setStep('email')} />
          <Recap value={email} onEdit={() => setStep('email')} />
          <Heading title="Enter your password" sub="Welcome back! Enter your password to continue." />
          <div className="mt-6">
            <PasswordField value={password} onChange={(v) => { setPassword(v); setPwError('') }} placeholder="Enter your password" error={pwError} onEnter={() => password && submitPassword()} />
          </div>
          {pwError && <FieldError>{pwError}</FieldError>}
          <div className="mt-2 text-right">
            <button onClick={() => setStep('forgot')} className="text-[15px] font-semibold text-ink">Forgot password?</button>
          </div>
          <Btn onClick={submitPassword} disabled={!password} className="mt-5 h-12 w-full text-[15px]">Log In</Btn>
        </div>
      </Card>
    )
  }

  if (step === 'create') {
    body = (
      <Card>
        <div className="p-12">
          <Back onClick={() => setStep('email')} />
          <Recap value={email} onEdit={() => setStep('email')} />
          <Heading title="Create a password" sub="You're creating a new Creators.app account." />
          <div className="mt-6">
            <PasswordField value={password} onChange={(v) => { setPassword(v); setPwError('') }} placeholder="Create a password" error={pwError} onEnter={() => password && submitCreate()} />
          </div>
          {pwError ? <FieldError>{pwError}</FieldError> : <p className="mt-3 text-[12px] text-muted">Use 8+ characters with a mix of letters, numbers & symbols.</p>}
          <Btn onClick={submitCreate} disabled={!password} className="mt-6 h-12 w-full text-[15px]">Create Account</Btn>
        </div>
      </Card>
    )
  }

  if (step === 'forgot' || step === 'inbox') {
    body = (
      <Card>
        <div className="p-12">
          <Back onClick={() => setStep('password')} />
          <Recap value={email} onEdit={() => setStep('email')} />
          {step === 'forgot' ? (
            <>
              <Heading title="Reset your password" sub="We'll send a reset link to the email above." />
              <Btn onClick={() => setStep('inbox')} className="mt-6 h-12 w-full text-[15px] font-semibold">Send Reset Link</Btn>
            </>
          ) : (
            <>
              <Heading title="Check your inbox" sub={`We've sent a password reset link to ${email}.`} />
              <Btn onClick={() => { setPassword(''); setPwError(''); setStep('password') }} className="mt-6 h-12 w-full text-[15px] font-semibold">Back to Log In</Btn>
              <button onClick={() => setStep('forgot')} className="mt-6 text-[13px] text-muted">Didn't get it? <span className="underline">Resend link</span></button>
            </>
          )}
        </div>
      </Card>
    )
  }

  if (step === 'otp') {
    body = (
      <Card>
        <div className="p-12">
          <Back onClick={() => setStep('phone')} />
          <Heading title="Enter verification code" sub={`We sent a 6-digit code to ${subLabel}.`} />
          <OtpRow otp={otp} setOtp={setOtp} error={!!otpError} clear={() => setOtpError('')} onDone={verifyOtp} refs={otpRefs} />
          {otpError && <FieldError>{otpError}</FieldError>}
          <p className="mt-5 text-center text-[12px] text-muted">
            Didn't get a code?{' '}
            {seconds > 0 ? (
              <span className="text-text">Resend in 00:{String(seconds).padStart(2, '0')}</span>
            ) : (
              <button onClick={() => { setSeconds(30); setOtp(['', '', '', '', '', '']); setOtpError('') }} className="font-medium text-ink underline">Resend code</button>
            )}
          </p>
          <Btn onClick={verifyOtp} disabled={otp.join('').length !== 6} className="mt-6 h-12 w-full text-[15px]">Verify</Btn>
        </div>
      </Card>
    )
  }

  if (step === 'profile') {
    body = (
      <Card width={440}>
        <div className="p-10 font-inter">
          <h2 className="text-center text-[28px] font-bold text-text">Complete your profile</h2>
          <p className="mt-4 text-center text-[14px] text-muted">This is how fans will see you.</p>
          <div className="mt-6 flex flex-col items-center">
            <label className="relative cursor-pointer">
              <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = '' }} />
              {avatar ? (
                <img src={avatar} alt="Your photo" className="h-[85px] w-[85px] rounded-full object-cover" />
              ) : (
                <span className={`flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[#d4d4d4] text-[#777] ${avatarError ? 'ring-2 ring-[#e5484d]' : ''}`}>
                  <Icon name="user" size={44} stroke={1.8} />
                  <span className="absolute -bottom-0 right-0 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-text text-white"><Icon name="plus" size={12} stroke={2.4} /></span>
                </span>
              )}
            </label>
            {avatar && (
              <label className="mt-2 cursor-pointer text-[12px] text-muted underline">
                Replace Photo
                <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = '' }} />
              </label>
            )}
            {avatarError && (
              <p className="mt-3 flex items-center gap-1.5 text-center text-[12px] text-[#b42318]" role="alert"><Icon name="warn" size={13} />{avatarError}</p>
            )}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="fn" className="mb-1.5 block text-[13px] text-muted">First Name</label>
              <input id="fn" value={first} onChange={(e) => onFirst(e.target.value)} className="h-14 w-full rounded-lg border border-line px-4 text-[16px] text-text outline-none focus:border-ink" />
            </div>
            <div>
              <label htmlFor="ln" className="mb-1.5 block text-[13px] text-muted">Last Name</label>
              <input id="ln" value={last} onChange={(e) => setLast(e.target.value)} className="h-14 w-full rounded-lg border border-line px-4 text-[16px] text-text outline-none focus:border-ink" />
            </div>
          </div>
          <div className="mt-5">
            <label htmlFor="un" className="mb-1.5 block text-[13px] text-muted">Username</label>
            <input id="un" value={username} onChange={(e) => { setUsername(e.target.value.toLowerCase().replace(/\s/g, '')); setUsernameTouched(true); setUsernameError('') }} className={`h-14 w-full rounded-lg border px-4 text-[16px] text-text outline-none focus:border-ink ${usernameError ? 'border-[#d92d2d]' : 'border-line'}`} />
            {usernameError && (
              <>
                <FieldError>{usernameError}</FieldError>
                {usernameError.includes('taken') && (
                  <div className="mt-2 flex items-center gap-2 text-[12px] text-muted">
                    Try:
                    {suggestions.map((s) => (
                      <button key={s} onClick={() => { setUsername(s); setUsernameError(''); setUsernameTouched(true) }} className="rounded-full bg-[#f1f0f3] px-3 py-1 text-ink hover:bg-[#e8e7ec]">{s}</button>
                    ))}
                  </div>
                )}
              </>
            )}
            <p className="mt-5 text-center text-[12px] text-muted">creators.app/{username || 'username'}</p>
          </div>
          <button onClick={submitProfile} disabled={!profileReady || !!avatarError} className={`mt-5 h-12 w-full rounded-lg text-[16px] font-medium text-white transition-colors disabled:bg-[#8a8a96] ${avatar ? 'bg-brand hover:bg-[#4a22e6]' : 'bg-ink hover:bg-black'}`}>Continue</button>
        </div>
      </Card>
    )
  }

  return (
    <Overlay onClose={step === 'profile' ? undefined : onClose} tint="bg-white/40 backdrop-blur-[10px]">
      {body}
      {cropSrc && <CropModal src={cropSrc} onCancel={() => setCropSrc(null)} onSave={(url) => { setAvatar(url); setCropSrc(null) }} />}
    </Overlay>
  )
}

function OtpRow({ otp, setOtp, error, clear, onDone, refs }) {
  const set = (i, v) => {
    const next = [...otp]
    next[i] = v
    setOtp(next)
    clear()
  }
  return (
    <div className="mt-6 flex justify-between gap-3">
      {otp.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          autoFocus={i === 0}
          inputMode="numeric"
          maxLength={1}
          value={d}
          aria-label={`Digit ${i + 1}`}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '').slice(-1)
            set(i, v)
            if (v && i < 5) refs.current[i + 1]?.focus()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus()
            if (e.key === 'Enter' && otp.join('').length === 6) onDone()
          }}
          onPaste={(e) => {
            const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
            if (!text) return
            e.preventDefault()
            setOtp(Array.from({ length: 6 }, (_, k) => text[k] || ''))
            refs.current[Math.min(text.length, 5)]?.focus()
            clear()
          }}
          className={`h-14 w-14 rounded-lg border text-center text-[20px] text-text outline-none focus:border-ink ${error ? 'border-[#d92d2d]' : 'border-line'}`}
        />
      ))}
    </div>
  )
}

function CropModal({ src, onCancel, onSave }) {
  const BOX = 376
  const R = 140
  const imgRef = useRef(null)
  const [nat, setNat] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [off, setOff] = useState({ x: 0, y: 0 })
  const drag = useRef(null)

  const base = nat ? BOX / Math.min(nat.w, nat.h) : 1
  const scale = base * zoom
  const dw = nat ? nat.w * scale : 0
  const dh = nat ? nat.h * scale : 0
  const clamp = (o, z = zoom) => {
    const s = base * z
    const mx = Math.max(0, (nat.w * s) / 2 - R)
    const my = Math.max(0, (nat.h * s) / 2 - R)
    return { x: Math.min(mx, Math.max(-mx, o.x)), y: Math.min(my, Math.max(-my, o.y)) }
  }

  const save = () => {
    const sx = (dw / 2 - off.x - R) / scale
    const sy = (dh / 2 - off.y - R) / scale
    const size = (R * 2) / scale
    const c = document.createElement('canvas')
    c.width = c.height = 400
    c.getContext('2d').drawImage(imgRef.current, sx, sy, size, size, 0, 0, 400, 400)
    onSave(c.toDataURL('image/jpeg', 0.92))
  }

  return (
    <Overlay onClose={onCancel} tint="bg-black/0" z={60}>
      <div className="anim-pop w-[440px] rounded-[20px] bg-white p-8 font-inter shadow-[0_8px_30px_rgba(0,0,0,0.18)]" role="dialog" aria-modal="true" aria-label="Crop your photo">
        <h3 className="text-center text-[20px] font-bold text-text">Crop your photo</h3>
        <p className="mx-auto mt-3 max-w-[360px] text-center text-[12px] text-muted">For best results, use a PNG or JPG image at least 300 × 300px.</p>
        <div
          className="relative mx-auto mt-6 cursor-grab select-none overflow-hidden rounded-lg bg-[#222] active:cursor-grabbing"
          style={{ width: BOX, height: BOX, touchAction: 'none' }}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, y: e.clientY, o: off } }}
          onPointerMove={(e) => drag.current && nat && setOff(clamp({ x: drag.current.o.x + e.clientX - drag.current.x, y: drag.current.o.y + e.clientY - drag.current.y }))}
          onPointerUp={() => (drag.current = null)}
        >
          <img ref={imgRef} src={src} alt="" draggable={false} onLoad={(e) => setNat({ w: e.target.naturalWidth, h: e.target.naturalHeight })} className="pointer-events-none absolute max-w-none" style={nat ? { width: dw, height: dh, left: BOX / 2 + off.x - dw / 2, top: BOX / 2 + off.y - dh / 2 } : { opacity: 0 }} />
          <div className="pointer-events-none absolute rounded-full border border-white" style={{ width: R * 2, height: R * 2, left: BOX / 2 - R, top: BOX / 2 - R, boxShadow: '0 0 0 999px rgba(0,0,0,0.38)' }} />
        </div>
        <div className="mt-5 flex items-center gap-3 text-text">
          <Icon name="image" size={14} />
          <input type="range" min="1" max="3" step="0.01" value={zoom} aria-label="Zoom" onChange={(e) => { const z = Number(e.target.value); setZoom(z); nat && setOff((o) => clamp(o, z)) }} className="h-1 flex-1 accent-ink" />
          <Icon name="image" size={20} />
        </div>
        <div className="mt-5 grid grid-cols-[1fr_1.5fr] gap-4">
          <button onClick={onCancel} className="h-12 rounded-lg text-[14px] text-muted hover:text-ink">Cancel</button>
          <Btn onClick={save} disabled={!nat} className="h-12 text-[16px]">Save Photo</Btn>
        </div>
      </div>
    </Overlay>
  )
}
