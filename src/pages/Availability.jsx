import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Btn, Icon, Overlay } from '../ui.jsx'
import { DAYS, useStore } from '../store.jsx'

const fmt = (t) => {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}
const TIMES = Array.from({ length: 36 }, (_, i) => {
  const mins = 360 + i * 30
  return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`
})
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const BOOKED = [
  { date: 7, who: 'Ananya Rao', when: 'Wed, Oct 7 · 6:00 PM', kind: 'Voice' },
  { date: 10, who: 'Meera Iyer', when: 'Sat, Oct 10 · 12:00 PM', kind: 'Video' },
  { date: 21, who: 'Ananya Rao', when: 'Wed, Oct 21 · 6:00 PM', kind: 'Voice' },
  { date: 22, who: 'Mamaearth', when: 'Thu, Oct 22 · 2:00 PM', kind: 'Video' },
]
const RECOMMENDED = { gap: '15 min', notice: '24 hours', ahead: '30 days ahead' }
const TZ = ['Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Europe/London (GMT)', 'America/New_York (EST)']

const same = (a, b) => JSON.stringify(a.ranges) === JSON.stringify(b.ranges)

function TimePill({ range, onChange, onRemove, canRemove, label }) {
  const [a, b] = range
  const set = (i, v) => {
    const next = [...range]
    next[i] = v
    if (i === 0 && v >= next[1]) next[1] = TIMES[Math.min(TIMES.indexOf(v) + 1, TIMES.length - 1)]
    if (i === 1 && v <= next[0]) next[0] = TIMES[Math.max(TIMES.indexOf(v) - 1, 0)]
    onChange(next)
  }
  const sel = 'appearance-none bg-transparent text-[14px] outline-none cursor-pointer'
  return (
    <div className="group relative flex h-10 items-center gap-1 rounded-lg border border-line bg-white px-3 text-[14px]">
      <select aria-label={`${label} start`} value={a} onChange={(e) => set(0, e.target.value)} className={sel}>{TIMES.map((t) => <option key={t} value={t}>{fmt(t)}</option>)}</select>
      <span>–</span>
      <select aria-label={`${label} end`} value={b} onChange={(e) => set(1, e.target.value)} className={sel}>{TIMES.map((t) => <option key={t} value={t}>{fmt(t)}</option>)}</select>
      {canRemove && (
        <button onClick={onRemove} aria-label={`Remove ${label}`} className="absolute -right-2 -top-2 hidden h-5 w-5 items-center justify-center rounded-full bg-ink text-white group-focus-within:flex group-hover:flex"><Icon name="x" size={11} stroke={2.4} /></button>
      )}
    </div>
  )
}

function CopyPopover({ day, hours, onClose, onCopy }) {
  const others = DAYS.filter((d) => d !== day)
  const [picked, setPicked] = useState(() => others.filter((d) => !['Saturday', 'Sunday'].includes(d)))
  const toggle = (d) => setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]))
  const src = hours[day]
  const allSame = picked.length > 0 && picked.every((d) => hours[d].on && same(hours[d], src))
  const summary = src.ranges.map((r) => `${fmt(r[0])} – ${fmt(r[1])}`).join(', ')
  return (
    <div className="anim-pop absolute right-0 top-9 z-30 w-[280px] rounded-xl border border-line bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.14)]" role="dialog" aria-label={`Copy ${day}'s hours`}>
      <p className="text-[15px] font-semibold">Copy {day}’s hours to</p>
      <p className="mt-1 text-[12px] text-muted">{summary}</p>
      <ul className="mt-3 space-y-0.5">
        {others.map((d) => (
          <li key={d}>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-md py-1.5 text-[14px]">
              <input type="checkbox" checked={picked.includes(d)} onChange={() => toggle(d)} className="h-4 w-4 accent-ink" />
              <span className="flex-1">{d}</span>
              {!hours[d].on && <span className="text-[11px] text-muted">Turns it on</span>}
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] text-muted">{allSame ? 'These days already have the same hours.' : 'Replaces the hours on the days you pick.'}</p>
      <div className="mt-3 flex justify-end gap-2">
        <Btn variant="light" onClick={onClose} className="h-9 px-4 text-[13px]">Cancel</Btn>
        <Btn onClick={() => onCopy(picked)} disabled={!picked.length || allSame} className="h-9 px-4 text-[13px]">{picked.length ? `Copy to ${picked.length} day${picked.length > 1 ? 's' : ''}` : 'Copy'}</Btn>
      </div>
    </div>
  )
}

function UnavailableModal({ month, blocked, onClose, onAdd }) {
  const [view, setView] = useState({ y: 2026, m: month })
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [note, setNote] = useState('')
  const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7
  const total = new Date(view.y, view.m + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  const lo = start && end ? Math.min(start, end) : start
  const hi = start && end ? Math.max(start, end) : start
  const inOct = view.m === 9
  const disabled = (d) => inOct && (d <= 11 || blocked.some((b) => d >= b.start && d <= b.end))
  const pick = (d) => {
    if (!start || end) {
      setStart(d)
      setEnd(null)
    } else setEnd(d)
  }
  const conflicts = inOct && lo ? BOOKED.filter((b) => b.date >= lo && b.date <= hi) : []
  const days = lo ? hi - lo + 1 : 0
  const dateName = (d) => new Date(view.y, view.m, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  const changeMonth = (delta) => {
    setView((v) => ({ ...v, m: Math.min(11, Math.max(9, v.m + delta)) }))
    setStart(null)
    setEnd(null)
  }
  return (
    <Overlay onClose={onClose} z={65}>
      <div className="anim-pop max-h-[94vh] w-[560px] max-w-[94vw] overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl" role="dialog" aria-modal="true" aria-label="Add unavailable days">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[22px] font-semibold">Add unavailable days</h2>
            <p className="mt-1 text-[14px] text-muted">Pick the days you’re not available. No one can book you on these days.</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-text"><Icon name="x" size={18} /></button>
        </div>
        <div className="mt-5 rounded-xl border border-line p-4">
          <div className="flex items-center justify-between">
            <button aria-label="Previous month" onClick={() => changeMonth(-1)} className="text-quiet hover:text-ink"><Icon name="left" size={15} /></button>
            <p className="text-[16px] font-semibold">{MONTHS[view.m]} {view.y}</p>
            <button aria-label="Next month" onClick={() => changeMonth(1)} className="text-quiet hover:text-ink"><Icon name="right" size={15} /></button>
          </div>
          <div className="mt-3 grid grid-cols-7 text-center text-[11px] text-muted">{WEEKDAYS.map((w) => <span key={w} className="py-1">{w}</span>)}</div>
          <div className="grid grid-cols-7 gap-y-1">
            {cells.map((d, i) => {
              if (!d) return <span key={`e${i}`} />
              const off = disabled(d)
              const edge = lo && (d === lo || d === hi)
              const mid = lo && d > lo && d < hi
              return (
                <button key={d} disabled={off} onClick={() => pick(d)} aria-pressed={!!edge || !!mid} aria-label={dateName(d)} className={`h-10 text-[14px] ${edge ? 'rounded-md bg-ink text-white' : mid ? 'bg-[#e4e2ea]' : off ? 'text-[#c8c7d0]' : 'rounded-md hover:bg-side'}`}>{d}</button>
              )
            })}
          </div>
          {inOct && <p className="mt-2 text-[11px] text-muted">Oct 15–18 is already unavailable (Travelling).</p>}
        </div>
        {lo && <p className="mt-4 flex items-center gap-2 rounded-lg bg-side px-4 py-3 text-[14px] font-medium"><Icon name="calendar" size={14} />{lo === hi ? dateName(lo) : `${dateName(lo)} – ${dateName(hi)}`} · {days} day{days > 1 ? 's' : ''} unavailable</p>}
        <label className="mt-5 block text-[14px] font-medium" htmlFor="u-note">Note for yourself <span className="font-normal text-muted">(optional)</span></label>
        <input id="u-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Goa shoot" className="mt-2 h-11 w-full rounded-lg border border-line px-3 text-[14px] outline-none focus:border-ink" />
        {conflicts.length > 0 && (
          <div className="mt-5 rounded-xl bg-[#fff6e8] p-4 text-[#b45309]" role="alert">
            <p className="flex items-center gap-2 text-[14px] font-semibold"><Icon name="warn" size={14} />{conflicts.length} booked call{conflicts.length > 1 ? 's' : ''} fall on these days</p>
            {conflicts.map((c) => <p key={c.who + c.date} className="mt-2 text-[13px]"><b className="font-semibold text-ink">{c.who}</b> <span className="ml-1">{c.when} · {c.kind}</span></p>)}
            <p className="mt-3 text-[13px]">These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
          </div>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <Btn variant="light" onClick={onClose} className="h-11 px-5 text-[14px]">Cancel</Btn>
          <Btn disabled={!lo} onClick={() => onAdd({ id: `x${Date.now()}`, start: lo, end: hi, m: view.m, note: note.trim() || 'Unavailable' })} className="h-11 px-5 text-[14px]">Add unavailable days</Btn>
        </div>
      </div>
    </Overlay>
  )
}

function Select({ label, value, options, onChange }) {
  return (
    <div className="flex items-center justify-between text-[14px]">
      <label htmlFor={label}>{label}</label>
      <div className="relative">
        <select id={label} value={value} onChange={(e) => onChange(e.target.value)} className="h-9 appearance-none rounded-lg bg-side pl-3 pr-8 text-[14px] outline-none">{options.map((o) => <option key={o}>{o}</option>)}</select>
        <Icon name="down" size={12} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-quiet" />
      </div>
    </div>
  )
}

export default function Availability() {
  const { hours: sHours, setHours: setSHours, unavailable: sUnav, setUnavailable: setSUnav, rules: sRules, setRules: setSRules, prices: sPrices, setPrices: setSPrices, markBookingsReady, toast } = useStore()
  const navigate = useNavigate()
  const [hours, setHours] = useState(sHours)
  const [unav, setUnav] = useState(sUnav)
  const [rules, setRules] = useState(sRules)
  const [prices, setPrices] = useState(sPrices)
  const [tz, setTz] = useState(TZ[0])
  const [tab, setTab] = useState('availability')
  const [copyFor, setCopyFor] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [leave, setLeave] = useState(null)
  const [saving, setSaving] = useState(false)
  const [copied, setCopied] = useState(false)
  const baseline = useRef(JSON.stringify({ hours: sHours, unav: sUnav, rules: sRules, prices: sPrices, tz: TZ[0] }))
  const sig = useMemo(() => JSON.stringify({ hours, unav, rules, prices, tz }), [hours, unav, rules, prices, tz])
  const dirty = sig !== baseline.current

  useEffect(() => {
    if (!dirty) return
    const warn = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    const intercept = (e) => {
      const a = e.target.closest?.('aside a[href]')
      if (a) {
        e.preventDefault()
        e.stopPropagation()
        setLeave({ to: a.getAttribute('href') })
      }
    }
    window.addEventListener('beforeunload', warn)
    document.addEventListener('click', intercept, true)
    return () => {
      window.removeEventListener('beforeunload', warn)
      document.removeEventListener('click', intercept, true)
    }
  }, [dirty])

  useEffect(() => {
    if (!copyFor) return
    const close = (e) => !e.target.closest?.('[role="dialog"]') && setCopyFor(null)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [copyFor])

  const save = (then) => {
    setSaving(true)
    setTimeout(() => {
      setSHours(hours)
      setSUnav(unav)
      setSRules(rules)
      setSPrices(prices)
      markBookingsReady()
      baseline.current = sig
      setSaving(false)
      toast('Changes saved')
      if (then) then()
    }, 700)
  }

  const guard = (go) => (dirty ? setLeave({ go }) : go())
  const setDay = (d, patch) => setHours((h) => ({ ...h, [d]: { ...h[d], ...patch } }))
  const addRange = (d) => {
    const rs = hours[d].ranges
    const last = rs[rs.length - 1]
    const i = Math.min(TIMES.indexOf(last[1]) + 2, TIMES.length - 2)
    setDay(d, { ranges: [...rs, [TIMES[i], TIMES[i + 1]]] })
  }
  const copyLink = () => {
    navigator.clipboard?.writeText('creator.link/aisha')
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="px-[34px] pb-28 pt-[30px]">
      <button onClick={() => guard(() => navigate('/dashboard/bookings'))} className="flex items-center gap-2 text-[14px] text-muted hover:text-ink"><Icon name="back" size={14} />Bookings</button>
      <header className="mt-4 flex items-start justify-between">
        <div>
          <h1 className="text-[28px] font-semibold leading-8">Availability & pricing</h1>
          <p className="mt-2 text-[14px] text-muted">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Icon name="globe" size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
            <select aria-label="Time zone" value={tz} onChange={(e) => setTz(e.target.value)} className="h-10 appearance-none rounded-lg border border-line bg-white pl-9 pr-9 text-[14px] outline-none">{TZ.map((z) => <option key={z}>{z}</option>)}</select>
            <Icon name="down" size={12} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-quiet" />
          </div>
          <Btn onClick={() => save()} disabled={!dirty || saving} className="h-10 px-5 text-[14px]">{saving ? 'Saving…' : 'Save availability'}</Btn>
        </div>
      </header>

      <div className="mt-6 inline-flex gap-1 rounded-xl border border-line p-1" role="tablist">
        {[['availability', 'calendar', 'Availability'], ['pricing', 'dollar', 'Pricing']].map(([k, ic, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => (k === tab ? null : guard(() => setTab(k)))} className={`flex h-10 items-center gap-2 rounded-lg px-4 text-[14px] font-medium ${tab === k ? 'bg-ink text-white' : 'text-muted'}`}><Icon name={ic} size={14} />{l}</button>
        ))}
      </div>

      {tab === 'pricing' ? (
        <section className="mt-6 max-w-[560px] rounded-2xl border border-line p-6">
          <h2 className="text-[18px] font-semibold">Call prices</h2>
          <p className="mt-1 text-[14px] text-muted">What fans pay for each call. Brand calls are priced separately by your AI agent.</p>
          {[['video', 'Video call · 30 min'], ['voice', 'Voice call · 15 min']].map(([k, l]) => (
            <label key={k} className="mt-5 flex items-center justify-between text-[14px]">{l}
              <span className="flex h-10 items-center rounded-lg border border-line px-3"><span className="mr-1 text-muted">₹</span><input inputMode="numeric" aria-label={l} value={prices[k]} onChange={(e) => setPrices((p) => ({ ...p, [k]: Number(e.target.value.replace(/\D/g, '')) || 0 }))} className="w-24 text-right outline-none" /></span>
            </label>
          ))}
        </section>
      ) : (
        <div className="mt-6 grid grid-cols-[1fr_360px] items-start gap-6">
          <section className="rounded-2xl border border-line p-6">
            <h2 className="text-[18px] font-semibold">Weekly hours</h2>
            <p className="mt-2 text-[13px] leading-5 text-muted">Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.</p>
            <div className="mt-5">
              {DAYS.map((d, i) => {
                const day = hours[d]
                return (
                  <div key={d} className={`relative flex min-h-[58px] items-center py-2 ${i ? 'border-t border-[#efeef1]' : ''}`}>
                    <label className="flex w-[152px] shrink-0 cursor-pointer items-center gap-3 text-[15px]">
                      <input type="checkbox" checked={day.on} onChange={(e) => setDay(d, { on: e.target.checked })} className="h-5 w-5 accent-ink" aria-label={`${d} available`} />
                      <span className={day.on ? 'font-medium' : 'text-muted'}>{d}</span>
                    </label>
                    {day.on ? (
                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        {day.ranges.map((r, ri) => (
                          <TimePill key={ri} label={`${d} hours ${ri + 1}`} range={r} canRemove={day.ranges.length > 1} onRemove={() => setDay(d, { ranges: day.ranges.filter((_, x) => x !== ri) })} onChange={(nr) => setDay(d, { ranges: day.ranges.map((x, xi) => (xi === ri ? nr : x)) })} />
                        ))}
                        <button onClick={() => addRange(d)} aria-label={`Add hours on ${d}`} className="flex h-10 w-8 items-center justify-center rounded-lg border border-line text-ink hover:bg-side"><Icon name="plus" size={14} /></button>
                      </div>
                    ) : (
                      <span className="flex-1 text-[14px] text-muted">Unavailable</span>
                    )}
                    <div className="relative">
                      <button onClick={() => setCopyFor(copyFor === d ? null : d)} disabled={!day.on} className={`text-[13px] ${copyFor === d ? 'font-semibold text-ink' : 'text-muted'} hover:text-ink disabled:opacity-40`}>Copy</button>
                      {copyFor === d && <CopyPopover day={d} hours={hours} onClose={() => setCopyFor(null)} onCopy={(picked) => { setHours((h) => { const n = { ...h }; picked.forEach((p) => (n[p] = { on: true, ranges: h[d].ranges.map((r) => [...r]) })); return n }); setCopyFor(null) }} />}
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-4 flex gap-3 rounded-lg bg-side p-4 text-[13px] leading-5 text-text"><Icon name="shield" size={14} className="mt-0.5 shrink-0" />Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</p>
          </section>

          <div className="space-y-4">
            <section className="rounded-2xl border border-line p-5">
              <h2 className="text-[17px] font-semibold">Unavailable days</h2>
              <p className="mt-3 text-[12px] leading-4 text-muted">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
              <ul className="mt-4 space-y-2">
                {unav.map((u) => (
                  <li key={u.id} className="flex items-center gap-4 rounded-lg bg-side px-3 py-2.5">
                    <span className="w-10 text-center text-[10px] leading-3 text-muted">{MONTHS[u.m ?? 9].slice(0, 3).toUpperCase()}<br /><b className="text-[15px] font-medium text-ink">{u.start === u.end ? u.start : `${u.start}–${u.end}`}</b></span>
                    <span className="flex-1 text-[13px]"><b className="block font-medium">{u.note}</b><span className="text-[12px] text-muted">Unavailable all day</span></span>
                    <button onClick={() => setUnav((x) => x.filter((y) => y.id !== u.id))} aria-label={`Remove ${u.note}`} className="text-quiet hover:text-ink"><Icon name="x" size={14} /></button>
                  </li>
                ))}
              </ul>
              <Btn variant="light" onClick={() => setAddOpen(true)} className="mt-3 h-10 w-full text-[14px]">Add unavailable days</Btn>
            </section>

            <section className="rounded-2xl border border-line p-5">
              <h2 className="text-[17px] font-semibold">Booking rules</h2>
              <p className="mt-3 text-[12px] text-muted">Recommended settings — most creators keep these.</p>
              <div className="mt-4 space-y-4">
                <Select label="Break between calls" value={rules.gap} options={['0 min', '5 min', '10 min', '15 min', '30 min']} onChange={(v) => setRules((r) => ({ ...r, gap: v }))} />
                <Select label="Notice before a booking" value={rules.notice} options={['1 hour', '6 hours', '12 hours', '24 hours', '48 hours']} onChange={(v) => setRules((r) => ({ ...r, notice: v }))} />
                <Select label="Book up to" value={rules.ahead} options={['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead']} onChange={(v) => setRules((r) => ({ ...r, ahead: v }))} />
              </div>
              <button onClick={() => setRules(RECOMMENDED)} className="mt-4 text-[13px] font-medium">Reset to recommended</button>
            </section>

            <section className="rounded-2xl border border-line p-5">
              <h2 className="text-[17px] font-semibold">Barter collaborations</h2>
              <p className="mt-3 text-[12px] leading-4 text-muted">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
              <p className="mt-3 flex items-start gap-2 text-[13px] font-medium"><i className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" />Available to you — under 10,000 Instagram followers</p>
              <p className="mt-3 text-[12px] leading-4 text-muted">AI never takes a barter call, even if your AI is on. You’ll handle those yourself.</p>
            </section>
          </div>
        </div>
      )}

      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-3 rounded-2xl border border-line bg-white py-2 pl-4 pr-2 shadow-[0_6px_24px_rgba(0,0,0,0.1)]">
        <Icon name="globe" size={14} />
        <p className="text-[11px] leading-3 text-muted">Your booking page<br /><b className="text-[13px] font-semibold text-ink">creator.link/aisha</b></p>
        <button onClick={copyLink} className="h-9 rounded-lg border border-line px-4 text-[13px] font-semibold">{copied ? 'Copied' : 'Copy'}</button>
        <a href="https://creator.link/aisha" onClick={(e) => e.preventDefault()} className="flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-[13px] font-semibold text-white"><Icon name="external" size={12} />Open</a>
      </div>

      {addOpen && <UnavailableModal month={9} blocked={unav.filter((u) => (u.m ?? 9) === 9)} onClose={() => setAddOpen(false)} onAdd={(u) => { setUnav((x) => [...x, u]); setAddOpen(false) }} />}

      {leave && (
        <Overlay onClose={() => setLeave(null)} z={70}>
          <div className="anim-pop w-[440px] max-w-[94vw] rounded-2xl bg-white p-6 shadow-2xl" role="alertdialog" aria-modal="true" aria-label="Save changes to availability?">
            <h2 className="text-[20px] font-semibold">Save changes to availability?</h2>
            <p className="mt-3 text-[14px] leading-5 text-muted">You changed your weekly hours. If you leave now, these changes won’t be saved.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Btn variant="light" onClick={() => { baseline.current = sig; const l = leave; setLeave(null); l.go ? l.go() : navigate(l.to) }} className="h-11 text-[14px]">Discard</Btn>
              <Btn onClick={() => { const l = leave; setLeave(null); save(() => (l.go ? l.go() : navigate(l.to))) }} className="h-11 text-[14px]">Save and leave</Btn>
            </div>
            <button onClick={() => setLeave(null)} className="mt-4 block w-full text-center text-[14px] font-medium">Keep editing</button>
          </div>
        </Overlay>
      )}
    </div>
  )
}
