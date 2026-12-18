import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Avatar, Btn, Icon } from '../ui.jsx'
import { useStore } from '../store.jsx'

const groups = [
  { label: 'OVERVIEW', items: [['Home', 'home', ''], ['Bookings', 'calendar', 'bookings'], ['Messages', 'chat', 'messages'], ['Analytics', 'chart', 'analytics']] },
  { label: 'MAIN', items: [['Brands & Work', 'handshake', 'brands-and-work', 3], ['DM Automation', 'bolt', 'dm-automation'], ['Scheduling Posts', 'image', 'scheduling-posts']] },
  { label: 'MORE', items: [['Wallet & Earnings', 'wallet', 'wallet-and-earnings'], ['Learn & Earn', 'book', 'learn-and-earn']] },
]

function Toasts() {
  const { toasts, closeToast } = useStore()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-10 z-[80] flex flex-col items-center gap-2">
      {toasts.map((t) => (
        <div key={t.id} role="status" className={`anim-toast pointer-events-auto flex items-center gap-3 rounded-full px-5 py-3 text-[14px] text-white shadow-lg ${t.tone === 'dark' ? 'bg-ink' : 'bg-[#16a34a]'}`}>
          <Icon name="check" size={15} stroke={2.2} />
          {t.message}
          {t.action && (
            <button onClick={() => { t.action.run(); closeToast(t.id) }} className="font-semibold underline">{t.action.label}</button>
          )}
        </div>
      ))}
    </div>
  )
}

function CallAlerts() {
  const { minsToCall, dismissed, setDismissed, upcoming } = useStore()
  const navigate = useNavigate()
  const call = upcoming.find((u) => u.today)
  if (!call) return null
  const live = minsToCall <= 0
  const soon = minsToCall > 0 && minsToCall <= 10
  const key = live ? 'live' : 'soon'
  if ((!live && !soon) || dismissed[key]) return null
  const dismiss = () => setDismissed((d) => ({ ...d, [key]: true }))
  return (
    <div className="anim-toast fixed right-6 top-6 z-[70] w-[344px] rounded-2xl border border-line bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)]" role="alert">
      <div className="flex gap-3">
        <Avatar letter={call.name[0]} size={40} className="!bg-[#f1f0f5]" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium tracking-wide text-muted">{live ? 'STARTED 2 MIN AGO' : 'STARTS IN 10 MIN'}</p>
          <p className="mt-0.5 text-[16px] font-semibold text-ink">{live ? `${call.name.split(' ')[0]} is waiting for you` : `Your call with ${call.name.split(' ')[0]} is coming up`}</p>
          <p className="mt-0.5 text-[12px] text-muted">{call.name} · Video · {call.mins} min</p>
        </div>
        <button onClick={dismiss} aria-label="Dismiss" className="self-start text-quiet hover:text-ink"><Icon name="x" size={15} /></button>
      </div>
      <div className="mt-3 flex gap-2">
        {!live && <button onClick={dismiss} className="h-9 flex-1 rounded-lg border border-line bg-white text-[13px] font-medium">Remind me in 5 min</button>}
        <Btn onClick={() => { dismiss(); navigate('/dashboard/bookings'); window.dispatchEvent(new Event('open-lobby')) }} variant={live ? 'danger' : 'dark'} className="h-9 flex-1 text-[13px]"><Icon name="video" size={14} />{live ? 'Join now' : 'Open lobby'}</Btn>
      </div>
    </div>
  )
}

export default function Shell() {
  const { user, signOut, minsToCall, setMinsToCall, setDismissed } = useStore()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const close = () => setMenu(false)
    window.addEventListener('click', close)
    return () => window.removeEventListener('click', close)
  }, [])

  const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase()
  const fullName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Creator'

  return (
    <div className="flex min-h-screen bg-white text-ink">
      <aside className="sticky top-0 flex h-screen w-[266px] shrink-0 flex-col border-r border-[#e8e8ee] bg-side px-5 pb-5 pt-6">
        <div className="flex items-center gap-2"><span className="h-6 w-6 rounded-md bg-ink" /><span className="text-[16px] font-semibold">Creators.app</span></div>
        <p className="mt-6 text-[11px] tracking-wide text-muted">YOUR WEBSITE</p>
        <button onClick={() => navigate('/welcome')} className="mt-2 flex h-[55px] w-full items-center gap-3 rounded-xl border border-line bg-white px-3 text-left text-[14px]">
          <Avatar src={user.avatar} letter={initials} size={32} className="!bg-text !text-white" />
          <span className="flex-1 truncate">creators.app/{user.username}</span>
          <Icon name="right" size={15} className="text-quiet" />
        </button>
        <nav className="mt-6 flex-1 overflow-y-auto">
          {groups.map((g) => (
            <div key={g.label} className="mb-5">
              <p className="mb-2 text-[11px] tracking-wide text-muted">{g.label}</p>
              {g.items.map(([label, icon, to, badge]) => (
                <NavLink key={label} to={`/dashboard${to ? `/${to}` : ''}`} end={!to} className={({ isActive }) => `mb-0.5 flex h-[44px] items-center gap-3 rounded-lg px-3 text-[15px] ${isActive ? 'border border-line bg-white font-medium' : 'text-text hover:bg-white/60'}`}>
                  <Icon name={icon} size={16} />
                  <span className="flex-1">{label}</span>
                  {badge && <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#ef4444] px-1 text-[11px] font-medium text-white">{badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <label className="mb-3 block text-[11px] text-muted">
          Demo: call time
          <select value={minsToCall} onChange={(e) => { setMinsToCall(Number(e.target.value)); setDismissed({}) }} className="mt-1 block h-8 w-full rounded-md border border-line bg-white px-2 text-[12px] text-text">
            <option value={135}>Starts in 2h 15m</option>
            <option value={10}>Starts in 10 min</option>
            <option value={0}>Call has started</option>
          </select>
        </label>
        <div className="relative">
          {menu && (
            <div className="anim-pop absolute bottom-[64px] left-0 right-0 rounded-xl border border-line bg-white p-1 shadow-lg">
              <button onClick={() => { signOut(); navigate('/') }} className="w-full rounded-lg px-3 py-2 text-left text-[14px] hover:bg-side">Sign out</button>
            </div>
          )}
          <button onClick={(e) => { e.stopPropagation(); setMenu((m) => !m) }} aria-label="Account menu" className="flex h-[62px] w-full items-center gap-3 rounded-xl border border-line bg-white px-3 text-left">
            <Avatar letter={initials || 'C'} size={32} className="!bg-text !text-white" />
            <span className="min-w-0 flex-1">
              <span className="block text-[14px] font-medium">{fullName}</span>
              <span className="block truncate text-[11px] text-muted">{user.email || user.phone || ''}</span>
            </span>
            <span className="text-quiet"><Icon name="up" size={12} /><Icon name="down" size={12} className="-mt-1" /></span>
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1"><Outlet /></main>
      <CallAlerts />
      <Toasts />
    </div>
  )
}
