import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store.jsx'
import AuthModal from '../auth/AuthModal.jsx'

export default function Landing() {
  const [open, setOpen] = useState(false)
  const { user } = useStore()
  const navigate = useNavigate()
  const start = () => (user ? navigate('/dashboard') : setOpen(true))

  return (
    <div className="min-h-screen bg-[#fafafa] font-inter text-[#333]">
      <header className="flex h-[65px] items-center justify-between bg-[#f5f5f5] px-6">
        <div className="h-6 w-[110px] bg-[#bdbdbd]" aria-label="Logo placeholder" />
        <nav className="absolute left-1/2 hidden -translate-x-[calc(50%+160px)] gap-8 text-[15px] text-[#777] md:flex">
          {['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <button onClick={start} className="text-[15px] text-[#1a1a1a]">{user ? 'Dashboard' : 'Sign In'}</button>
          <button onClick={start} className="rounded-lg bg-[#1a1a1a] px-4 py-2.5 text-[15px] text-white hover:bg-black">Join as a Creator</button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 pb-24 pt-[92px] text-center">
        <p className="text-[13px] tracking-[0.1em] text-[#888]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="mx-auto mt-4 max-w-[680px] text-[48px] font-bold leading-[58px] text-[#333]">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="mx-auto mt-5 max-w-[540px] text-[18px] leading-[22px] text-[#777]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button onClick={start} className="h-10 rounded bg-[#4d4d4d] px-6 text-[15px] text-white hover:bg-[#3d3d3d]">Get Started</button>
          <button className="h-[43px] rounded border border-[#ccc] bg-white px-6 text-[15px] text-[#444]">Learn More</button>
        </div>
        <div className="mx-auto mt-5 flex h-[460px] max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-[15px] tracking-wide text-[#888]">IMAGE PLACEHOLDER</div>
      </main>

      {open && <AuthModal onClose={() => setOpen(false)} />}
    </div>
  )
}
