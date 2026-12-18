import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Btn, Icon } from '../ui.jsx'
import { useStore } from '../store.jsx'

const colors = [['Purple', '#592eff'], ['Charcoal', '#000000'], ['Orange', '#ff5a00'], ['Red', '#e8281e']]
const fonts = [['Geist', "'Geist Variable'"], ['Figtree', "'Figtree Variable'"], ['DM Sans', "'DM Sans Variable'"], ['Urbanist', "'Urbanist Variable'"]]

function Preview({ color, font, username, avatar }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white" style={{ fontFamily: `${font}, sans-serif` }}>
      <div className="flex items-center gap-2 bg-[#f1f0ec] px-4 py-3">
        {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#d0cecb]" />)}
        <span className="ml-3 rounded-full bg-white px-3 py-1 text-[12px] text-text">creators.app/{username}</span>
      </div>
      <div className="h-[718px] overflow-hidden px-[44px] pb-6">
        <div className="flex items-center justify-between border-b border-[#eee] py-3 text-[9px]">
          <div className="flex gap-4"><span className="border-b border-ink pb-1 font-medium">Home</span><span>Exclusive</span></div>
          <div className="flex items-center gap-3">
            <span>Log In</span>
            <span className="rounded px-3 py-1.5 text-white" style={{ background: color }}>Join</span>
          </div>
        </div>
        <div className="mt-7 grid grid-cols-[211px_1fr_165px] gap-3">
          <div>
            <div className="h-[220px] rounded-lg bg-gradient-to-b from-[#f6a97a] via-[#8f6d86] to-[#2b2236]" />
            <div className="-mt-10 flex flex-col items-center rounded-b-lg bg-sand px-3 pb-3 text-center">
              <div className="h-[58px] w-[58px] overflow-hidden rounded-full border-2" style={{ borderColor: color }}>
                {avatar ? <img src={avatar} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center bg-[#d4d4d4] text-[#777]"><Icon name="user" size={26} /></div>}
              </div>
              <p className="mt-1.5 text-[11px] font-semibold">Maya Chen</p>
              <p className="mt-1 text-[7px] leading-3 text-muted">Yoga teacher & wellness coach · slow living advocate. Sharing what's helping me build a more mindful step at a time.</p>
              <div className="mt-2 flex gap-1.5">
                <span className="rounded px-3 py-1.5 text-[7px] text-white" style={{ background: color }}>Send Enquiry</span>
                <span className="rounded border border-line bg-white px-3 py-1.5 text-[7px]">Connect</span>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-sand p-3"><p className="text-[8px] font-semibold">Highlights</p><div className="mt-2 h-10 rounded bg-[#e6e4e0]" /></div>
          </div>
          <div>
            <div className="flex gap-1.5 text-[7px]">
              <span className="rounded-full bg-ink px-2.5 py-1 text-white">All</span>
              <span className="rounded-full border border-line px-2.5 py-1">Members Only</span>
              <span className="rounded-full border border-line px-2.5 py-1">Public</span>
            </div>
            <p className="mt-3 text-[7px] font-semibold">Recent</p>
            <div className="mt-1.5 grid h-[190px] grid-cols-3 gap-px overflow-hidden rounded bg-white">
              <div className="col-span-2 row-span-2 bg-[#c9c8c5]" /><div className="bg-[#c9c8c5]" /><div className="bg-[#c9c8c5]" />
            </div>
            <p className="mt-2 text-[7px]">Sunday market haul + what's in my studio bag this week</p>
            <p className="mt-4 text-[7px] leading-3">Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students' bodies…</p>
            <div className="mt-3 h-[190px] rounded bg-[#c9c8c5]" />
          </div>
          <div>
            <div className="rounded-lg bg-gradient-to-br from-[#3a1fa8] to-[#1b1330] p-3 text-white">
              <p className="text-[6px] tracking-wide opacity-70">UPCOMING EVENT</p>
              <p className="mt-6 text-[9px] font-semibold leading-3">Live Q&A: Building a Slow Morning Routine</p>
              <span className="mt-2 inline-block rounded bg-white px-2 py-0.5 text-[6px] text-ink">Set Reminder</span>
            </div>
            <p className="mt-3 text-[8px] font-semibold">Subscriptions</p>
            {[['Community', 199], ['Inner Circle', 599]].map(([n, p]) => (
              <div key={n} className="mt-2 rounded-lg bg-sand p-2.5">
                <p className="text-[7px] font-medium">{n}</p>
                <p className="mt-1 text-[11px] font-semibold">₹{p}<span className="text-[6px] font-normal text-muted"> /mo</span></p>
                <span className="mt-2 block rounded py-1 text-center text-[7px] text-white" style={{ background: color }}>Subscribe</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Welcome() {
  const { user, setUser } = useStore()
  const navigate = useNavigate()
  const [color, setColor] = useState(user.color || colors[0][1])
  const [font, setFont] = useState(user.font || fonts[0][1])

  const go = (save) => {
    if (save) setUser({ ...user, color, font })
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-white px-12 pb-16 pt-10">
      <div className="mx-auto max-w-[1344px]">
        <h1 className="text-center text-[30px] font-semibold text-text">Here's your website</h1>
        <p className="mt-2 text-center text-[15px] text-muted">Preview and customize the look — you can always change this later.</p>
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[800px_1fr]">
          <Preview color={color} font={font} username={user.username} avatar={user.avatar} />
          <div className="space-y-4">
            <div className="rounded-2xl border border-line p-7">
              <h2 className="text-[20px] font-semibold text-text">Make it yours</h2>
              <p className="mt-6 text-[14px] text-muted">Pick a look for your site. You can change this anytime.</p>
              <p className="mt-6 text-[14px] text-muted">Color</p>
              <div className="mt-4 flex gap-6" role="radiogroup" aria-label="Color">
                {colors.map(([label, hex]) => (
                  <button key={label} role="radio" aria-checked={color === hex} onClick={() => setColor(hex)} className="flex flex-col items-center gap-2 text-[13px] text-muted">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-full ${color === hex ? 'ring-2 ring-ink ring-offset-2' : ''}`}><span className="h-full w-full rounded-full" style={{ background: hex }} /></span>
                    {label}
                  </button>
                ))}
              </div>
              <p className="mt-8 text-[14px] text-muted">Font</p>
              <div className="mt-3 space-y-3" role="radiogroup" aria-label="Font">
                {fonts.map(([label, family]) => (
                  <button key={label} role="radio" aria-checked={font === family} onClick={() => setFont(family)} className={`flex h-[46px] w-full items-center gap-3 rounded-lg bg-sand px-4 text-[15px] text-text ${font === family ? 'border-2 border-ink' : 'border border-transparent'}`}>
                    <span className="text-[18px]" style={{ fontFamily: `${family}, sans-serif` }}>Aa</span>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <ul className="space-y-4 rounded-2xl border border-line p-7 text-[15px] text-muted">
              <li className="flex items-center gap-3"><Icon name="image" size={18} />Post exclusive content for your subscribers</li>
              <li className="flex items-center gap-3"><Icon name="card" size={18} />Sell memberships & one-off unlocks</li>
              <li className="flex items-center gap-3"><Icon name="link" size={18} />Replace every other bio link with this one</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex gap-4">
          <Btn variant="brand" onClick={() => go(true)} className="h-16 px-6 text-[18px]">Complete Building the Website</Btn>
          <button onClick={() => go(false)} className="h-16 rounded-lg border border-line bg-[#fafaf8] px-10 text-[18px] text-text hover:bg-white">Skip to Dashboard</button>
        </div>
      </div>
    </div>
  )
}
