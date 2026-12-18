import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar, Btn, Icon, Overlay } from '../ui.jsx'
import { useStore } from '../store.jsx'

const money = (n) => `₹${n.toLocaleString('en-IN')}`
const kindIcon = (k) => (k === 'video' ? 'video' : 'phone')
const kindLabel = (k) => (k === 'video' ? 'Video' : 'Voice')
const REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other']

function Intro() {
  const navigate = useNavigate()
  return (
    <div className="px-[40px] pb-16 pt-[30px]">
      <h1 className="text-[28px] font-semibold">Bookings</h1>
      <p className="mt-1 text-[14px] text-muted">Get booked for 1:1 calls by fans and brands.</p>
      <section className="relative mt-5 overflow-hidden rounded-[28px] bg-ink px-14 py-14 text-white">
        <div className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-4 top-[40px] h-[280px] w-[280px] rounded-full border border-white/10" />
        <p className="text-[12px] font-medium tracking-[0.12em] text-white/70">BOOKINGS · 1:1 CALLS</p>
        <h2 className="mt-5 max-w-[520px] text-[38px] font-semibold leading-[46px]">Get paid for your time, and let brands come to you</h2>
        <p className="mt-7 max-w-[520px] text-[16px] leading-[25px] text-white/85">Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
        <button onClick={() => navigate('/dashboard/bookings/availability')} className="mt-7 flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-[15px] font-medium text-ink">Set up bookings <Icon name="external" size={14} /></button>
        <p className="mt-4 text-[13px] text-white/55">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        <div className="absolute right-[90px] top-[84px] hidden w-[270px] rotate-[-4deg] rounded-xl bg-white p-4 text-ink shadow-2xl lg:block">
          <div className="flex items-center gap-2 text-[13px]"><Avatar letter="P" size={22} /><div><p className="font-semibold">Priya Sharma</p><p className="text-[10px] text-muted">Video · 30 min · Thu 4:00 PM</p></div><span className="ml-auto text-[13px] font-semibold">₹1,500</span></div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[12px] font-medium"><span className="rounded-lg border border-line py-2">Decline</span><span className="rounded-lg bg-ink py-2 text-white">Accept</span></div>
        </div>
        <span className="absolute bottom-[110px] right-[90px] hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-ink lg:flex"><Icon name="handshake" size={12} />Nike wants a collab call</span>
      </section>
      <section className="mt-5 overflow-hidden rounded-2xl border border-line">
        <div className="flex items-center justify-between border-b border-line px-7 py-5 text-[12px] font-medium tracking-[0.1em] text-muted">
          <span>GET STARTED · 2 STEPS + 2 OPTIONAL</span>
          <span className="flex items-center gap-3 normal-case tracking-normal"><span className="flex gap-1.5"><i className="h-[3px] w-7 rounded bg-line" /><i className="h-[3px] w-7 rounded bg-line" /></span>0 of 2 done</span>
        </div>
        <div className="grid md:grid-cols-2">
          <div className="p-7 md:border-r md:border-line">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-side text-[13px] font-medium">1</span>
            <h3 className="mt-3 text-[18px] font-semibold">Set your hours & prices</h3>
            <p className="mt-2 text-[14px] text-muted">Pick when people can book you and what each call costs — all on one page.</p>
            <Btn onClick={() => navigate('/dashboard/bookings/availability')} className="mt-5 h-10 px-4 text-[14px]"><Icon name="calendar" size={14} />Set hours & prices</Btn>
          </div>
          <div className="p-7">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-side text-[13px] font-medium">2</span>
            <h3 className="mt-3 flex items-center gap-2 text-[18px] font-semibold">Let AI take brand calls <span className="rounded-full bg-side px-2 py-0.5 text-[11px] font-normal">Optional</span></h3>
            <p className="mt-2 text-[14px] text-muted">Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

function RequestCard({ r, onAccept, onDecline, onDetails, selected }) {
  return (
    <article className={`rounded-2xl border bg-white p-5 ${selected ? 'border-2 border-ink' : 'border-line'}`}>
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <Avatar letter={r.name[0]} size={26} className="mt-0.5" />
          <div>
            <p className="flex items-center gap-2.5 text-[16px] font-semibold">{r.name}<span className="flex items-center gap-1 text-[11px] font-normal text-text"><Icon name={kindIcon(r.kind)} size={12} />{kindLabel(r.kind)} · {r.mins} min</span></p>
            <p className="mt-1 text-[13px] text-muted">{r.handle} · {r.note}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[17px] font-semibold">{money(r.price)}</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] text-[#b45309]"><Icon name="clock" size={11} />{r.respond}</span>
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-[14px]"><Icon name="calendar" size={13} className="text-quiet" />{r.when}</p>
      {r.clash && <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-side px-3 py-1.5 text-[11px] text-text"><Icon name="clock" size={11} />1 other request for this time · the first one you accept gets the slot</p>}
      <div className="mt-4 flex items-center justify-between">
        <button onClick={onDetails} className="flex items-center gap-1 text-[14px] text-ink">View details <Icon name="right" size={13} /></button>
        <div className="flex gap-2">
          <Btn variant="light" onClick={onDecline} className="h-10 px-4 text-[14px]">Decline</Btn>
          <Btn onClick={onAccept} className="h-10 px-4 text-[14px]">Accept</Btn>
        </div>
      </div>
    </article>
  )
}

function Panel({ item, onClose, onAccept, onDecline }) {
  const isRequest = !!item.respond
  return (
    <Overlay onClose={onClose} tint="bg-black/25" className="!items-stretch !justify-end">
      <aside className="anim-slide flex h-full w-[500px] max-w-full flex-col bg-white px-7 py-7" role="dialog" aria-modal="true" aria-label="Request details">
        <div className="flex items-start gap-4">
          <Avatar letter={item.name[0]} size={52} className="!text-[20px]" />
          <div className="flex-1">
            <h2 className="text-[22px] font-semibold">{item.name}</h2>
            <p className="text-[13px] text-muted">{item.handle || '@' + item.name.split(' ')[0].toLowerCase()} · Fan since {item.since || 'Aug 2026'}</p>
            <div className="mt-2 flex gap-2 text-[11px]">
              {item.note && <span className="rounded-full border border-line px-2.5 py-0.5">{item.note.includes('First') ? 'First-time booking' : item.note}</span>}
              {isRequest && <span className="rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[#b45309]">{item.respond}</span>}
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-text"><Icon name="x" size={18} /></button>
        </div>
        <hr className="my-6 border-line" />
        <dl className="space-y-5 text-[14px]">
          <Row icon={kindIcon(item.kind)} label="Call" value={`${kindLabel(item.kind)} call · ${item.mins} min`} />
          <Row icon="calendar" label="When" value={item.whenLong || (item.today ? `Today · ${item.time} IST` : `${item.day} ${item.date} · ${item.time} IST`)} sub={item.clash ? '1 other request for this time — the first one you accept gets the slot' : null} />
          <Row icon="wallet" label="Payment" value={`${money(item.price)} paid`} sub={`Held safely until you accept. Refunded to ${item.name.split(' ')[0]} automatically if you decline.`} />
        </dl>
        {item.longMessage && (
          <div className="mt-6 rounded-xl bg-side p-4 text-[14px]">
            <p className="text-[12px] font-medium text-muted">Message from {item.name.split(' ')[0]}</p>
            <p className="mt-2 leading-5">“{item.longMessage}”</p>
          </div>
        )}
        <div className="mt-auto flex justify-end gap-3 border-t border-line pt-5">
          {isRequest ? (
            <>
              <Btn variant="outlineDanger" onClick={onDecline} className="h-12 px-6 text-[15px]">Decline</Btn>
              <Btn onClick={onAccept} className="h-12 px-6 text-[15px]">Accept</Btn>
            </>
          ) : (
            <Btn variant="light" onClick={onClose} className="h-12 px-6 text-[15px]">Close</Btn>
          )}
        </div>
      </aside>
    </Overlay>
  )
}

function Row({ icon, label, value, sub }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-side text-text"><Icon name={icon} size={16} /></span>
      <div><dt className="text-[12px] text-muted">{label}</dt><dd className="font-semibold">{value}</dd>{sub && <p className="mt-0.5 text-[12px] font-normal text-muted">{sub}</p>}</div>
    </div>
  )
}

function DeclineModal({ r, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [link, setLink] = useState(true)
  const first = r.name.split(' ')[0]
  return (
    <Overlay onClose={onClose} z={65}>
      <div className="anim-pop w-[560px] max-w-[94vw] rounded-3xl bg-white p-7 shadow-2xl" role="dialog" aria-modal="true" aria-label={`Decline ${first}’s request`}>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[22px] font-semibold">Decline {first}’s request?</h2>
            <p className="mt-1 text-[14px] text-muted">{r.when.replace(' · ', ' · ').split(' – ')[0]} · {kindLabel(r.kind)} · {r.mins} min · {money(r.price)}</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-text"><Icon name="x" size={18} /></button>
        </div>
        <p className="mt-6 text-[14px] font-medium">Reason</p>
        <div className="mt-3 flex flex-wrap gap-2.5" role="radiogroup" aria-label="Reason">
          {REASONS.map((x) => (
            <button key={x} role="radio" aria-checked={reason === x} onClick={() => setReason(x)} className={`h-10 rounded-full border px-4 text-[14px] ${reason === x ? 'border-ink bg-ink text-white' : 'border-line bg-white'}`}>{x}</button>
          ))}
        </div>
        <p className="mt-5 text-[14px] font-medium">Message for {first} <span className="font-normal text-muted">(optional)</span></p>
        <p className="mt-1 text-[12px] text-muted">{first} will see this. A short note on why helps.</p>
        <div className="mt-3 rounded-lg border-2 border-ink p-3">
          <textarea value={msg} maxLength={300} onChange={(e) => setMsg(e.target.value)} placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`} className="h-16 w-full resize-none text-[14px] outline-none placeholder:text-quiet" aria-label={`Message for ${first}`} />
          <p className="text-right text-[12px] text-muted">{msg.length} / 300</p>
        </div>
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-[14px]">
          <input type="checkbox" checked={link} onChange={(e) => setLink(e.target.checked)} className="mt-1 h-4 w-4 accent-ink" />
          <span><b className="font-medium">Send my booking link so {first} can pick another time</b><br /><span className="text-[12px] text-muted">They’ll see your open times for the next 30 days.</span></span>
        </label>
        <p className="mt-4 flex items-center gap-2 rounded-lg bg-side px-4 py-3 text-[13px]"><Icon name="wallet" size={14} />{first} gets her {money(r.price)} back automatically. The slot opens up for others.</p>
        <div className="mt-5 flex justify-end gap-3">
          <Btn variant="light" onClick={onClose} className="h-11 px-6 text-[15px]">Cancel</Btn>
          <Btn variant="danger" onClick={() => onConfirm({ reason, msg, link })} className="h-11 px-6 text-[15px]">Decline request</Btn>
        </div>
      </div>
    </Overlay>
  )
}

function Confirm({ title, body, confirm, onClose, onConfirm }) {
  return (
    <Overlay onClose={onClose} z={65}>
      <div className="anim-pop w-[440px] max-w-[94vw] rounded-2xl bg-white p-6 shadow-2xl" role="alertdialog" aria-modal="true" aria-label={title}>
        <h2 className="text-[20px] font-semibold">{title}</h2>
        <p className="mt-2 text-[14px] text-muted">{body}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Btn variant="light" onClick={onClose} className="h-11 px-5 text-[14px]">Keep</Btn>
          <Btn variant="danger" onClick={onConfirm} className="h-11 px-5 text-[14px]">{confirm}</Btn>
        </div>
      </div>
    </Overlay>
  )
}

function NextCall({ call, mins, onJoin }) {
  const live = mins <= 0
  const open = mins > 0 && mins <= 10
  return (
    <section className="rounded-2xl bg-ink p-5 text-white">
      <div className="flex items-center justify-between text-[12px]">
        <span className="rounded-full bg-white/15 px-2.5 py-1">{live ? 'Live now' : 'Next call'}</span>
        <span className="text-white/80">{live ? 'Started 2 min ago' : open ? `in ${mins} min` : `in ${Math.floor(mins / 60)}h ${mins % 60}m`}</span>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-[17px] font-medium">{call.name[0]}</span>
        <div><p className="text-[18px] font-semibold">{call.name}</p><p className="text-[12px] text-white/70">Today · 4:00 PM · Video · {call.mins} min</p></div>
      </div>
      {live ? (
        <button onClick={onJoin} className="mt-5 h-10 w-full rounded-lg bg-[#e0464a] text-[14px] font-medium hover:bg-[#cc3a3e]">Join now</button>
      ) : open ? (
        <button onClick={onJoin} className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-white text-[14px] font-medium text-ink"><Icon name="video" size={14} />Join call</button>
      ) : (
        <button disabled className="mt-5 h-10 w-full rounded-lg bg-white/10 text-[14px] font-medium text-white/80 disabled:cursor-default">Opens at 3:50 PM</button>
      )}
      <p className="mt-3 text-[12px] text-white/60">{live ? `${call.name.split(' ')[0]} is waiting for you.` : open ? 'The join window is open.' : 'You can join 10 minutes before the call.'}</p>
    </section>
  )
}

export default function Bookings() {
  const { bookingsReady, requests, setRequests, brands, setBrands, upcoming, setUpcoming, minsToCall, toast, touched, setTouched } = useStore()
  const navigate = useNavigate()
  const [tab, setTab] = useState('fans')
  const [panel, setPanel] = useState(null)
  const [declining, setDeclining] = useState(null)
  const [menu, setMenu] = useState(null)
  const [cancelOne, setCancelOne] = useState(null)
  const [cancelAll, setCancelAll] = useState(false)
  const [lobby, setLobby] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const close = () => setMenu(null)
    const open = () => setLobby(true)
    window.addEventListener('click', close)
    window.addEventListener('open-lobby', open)
    return () => { window.removeEventListener('click', close); window.removeEventListener('open-lobby', open) }
  }, [])

  if (!bookingsReady) return <Intro />

  const list = tab === 'fans' ? requests : brands
  const setList = tab === 'fans' ? setRequests : setBrands
  const today = upcoming.find((u) => u.today)
  const live = minsToCall <= 0
  const open = minsToCall > 0 && minsToCall <= 10

  const accept = (r) => {
    setList((l) => l.filter((x) => x.id !== r.id))
    const [dayStr] = r.when.split(' · ')
    const [d, , date] = dayStr.replace(',', '').split(' ')
    setUpcoming((u) => [...u, { id: `a-${r.id}`, name: r.name, kind: r.kind, mins: r.mins, price: r.price, time: r.when.split(' · ')[1], day: d.toUpperCase().slice(0, 3), date: Number(date) || 0 }].sort((a, b) => (a.today ? -1 : b.today ? 1 : a.date - b.date)))
    setTouched(true)
    setPanel(null)
    toast(`Accepted · ${r.name} added to Upcoming`)
  }

  const decline = (r) => {
    const index = list.findIndex((x) => x.id === r.id)
    setList((l) => l.filter((x) => x.id !== r.id))
    setTouched(true)
    setDeclining(null)
    setPanel(null)
    toast(`Request declined · ${r.name.split(' ')[0]} is refunded ${money(r.price)}`, {
      action: { label: 'Undo', run: () => setList((l) => { const n = [...l]; n.splice(index, 0, r); return n }) },
      duration: 7000,
    })
  }

  const copyLink = () => {
    navigator.clipboard?.writeText('creator.link/aisha')
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="px-[34px] pb-20 pt-[30px]">
      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-[28px] font-semibold leading-8">Bookings</h1>
          <p className="mt-2 text-[14px] text-muted">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <div className="flex gap-3">
          <Btn variant="light" onClick={() => navigate('/dashboard/bookings/availability')} className="h-10 px-4 text-[14px] font-medium"><Icon name="calendar" size={14} />Manage availability & Pricing</Btn>
          {tab === 'fans' && <Btn onClick={() => setTab('brands')} className="h-10 px-4 text-[14px]"><Icon name="handshake" size={14} />Schedule a brand call</Btn>}
        </div>
      </header>

      {!touched && (
        <section className="mt-6 grid grid-cols-4 gap-5 border-b border-line pb-6">
          {['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings'].map((t) => (
            <div key={t} className="rounded-2xl border border-line p-1.5">
              <div className="rounded-xl bg-side px-3 py-2.5"><p className="flex items-center gap-2 text-[14px] text-muted"><Icon name="signal" size={13} className="text-[#7a5cff]" />{t}</p><p className="mt-1 text-[20px] font-medium">1,000</p></div>
              <p className="flex items-center gap-2 px-2.5 py-4 text-[16px] text-muted"><Icon name="trend" size={14} className="text-[#16a34a]" /><b className="font-medium text-[#16a34a]">+12</b> from last week</p>
            </div>
          ))}
        </section>
      )}

      <div className={`mt-6 grid gap-6 ${touched ? 'grid-cols-[1fr_340px]' : 'grid-cols-[1fr_340px]'}`}>
        <div>
          <div className="flex items-center justify-between">
            <div className="flex gap-1 rounded-xl border border-line p-1" role="tablist">
              {[['brands', 'Brands'], ['fans', 'Fans']].map(([k, l]) => (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`h-10 rounded-lg px-5 text-[14px] font-medium ${tab === k ? 'bg-ink text-white' : 'text-muted'}`}>{l}</button>
              ))}
            </div>
            <button onClick={() => toast('Past calls will show here after your first completed call.', { tone: 'dark' })} className="flex items-center gap-1 text-[14px]">Past calls <Icon name="right" size={13} /></button>
          </div>

          <div className="mt-7 flex items-center justify-between text-[12px]">
            <p className="flex items-center gap-2 font-medium tracking-wide text-muted">NEEDS YOUR RESPONSE <span className="rounded-full bg-side px-2 py-0.5 text-text">{list.length}</span></p>
            <p className="text-muted">Unanswered requests expire after 48h, or 2h before the call</p>
          </div>
          <div className="mt-3 space-y-4">
            {list.map((r) => (
              <RequestCard key={r.id} r={r} selected={panel?.id === r.id} onDetails={() => setPanel(r)} onAccept={() => accept(r)} onDecline={() => setDeclining(r)} />
            ))}
            {list.length === 0 && <p className="rounded-2xl border border-dashed border-line px-5 py-8 text-center text-[14px] text-muted">You're all caught up. New requests will show up here.</p>}
          </div>

          <p className="mt-8 flex items-center gap-2 text-[12px] font-medium tracking-wide text-muted">UPCOMING <span className="rounded-full bg-side px-2 py-0.5 text-text">{upcoming.length}</span></p>
          <div className="mt-3 rounded-2xl border border-line bg-white">
            {upcoming.map((u, i) => (
              <div key={u.id} className={`relative flex items-center gap-4 px-5 py-4 ${i ? 'border-t border-line' : ''}`}>
                <div className={`flex h-[54px] w-14 shrink-0 flex-col items-center justify-center rounded-lg ${u.today ? 'bg-ink text-white' : 'bg-side text-text'}`}>
                  <span className="text-[10px] font-medium tracking-wide">{u.day}</span>
                  <span className="text-[22px] font-medium leading-6">{u.date}</span>
                </div>
                <Avatar letter={u.name[0]} size={20} className="!text-[10px]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold">{u.name}</p>
                  <p className="mt-1 flex items-center gap-2 text-[13px] text-muted"><Icon name={kindIcon(u.kind)} size={12} />{u.time} · {kindLabel(u.kind)} · {u.mins} min · {money(u.price)}</p>
                </div>
                {u.today ? (
                  live ? (
                    <>
                      <span className="flex items-center gap-1.5 rounded-full bg-[#fdecec] px-3 py-1 text-[12px] text-[#c62828]"><i className="h-1.5 w-1.5 rounded-full bg-[#e0464a]" />Live</span>
                      <Btn variant="danger" onClick={() => setLobby(true)} className="h-9 px-4 text-[13px]"><Icon name="video" size={13} />Join now</Btn>
                    </>
                  ) : open ? (
                    <>
                      <span className="flex items-center gap-1.5 rounded-full bg-[#e8f7ee] px-3 py-1 text-[12px] text-[#15803d]"><Icon name="clock" size={12} />Join window open</span>
                      <Btn onClick={() => setLobby(true)} className="h-9 px-4 text-[13px]"><Icon name="video" size={13} />Join</Btn>
                    </>
                  ) : (
                    <span className="flex items-center gap-2 text-[13px] text-text"><Icon name="clock" size={13} />Starts in {Math.floor(minsToCall / 60)}h {minsToCall % 60}m</span>
                  )
                ) : (
                  <Btn variant="light" onClick={() => setPanel(u)} className="h-9 px-4 text-[13px]">Details</Btn>
                )}
                <div className="relative" onClick={(e) => e.stopPropagation()}>
                  <button aria-label={`More options for ${u.name}`} aria-haspopup="menu" aria-expanded={menu === u.id} onClick={() => setMenu(menu === u.id ? null : u.id)} className="flex h-9 w-9 items-center justify-center rounded-lg text-text hover:bg-side"><Icon name="more" size={18} stroke={2.4} /></button>
                  {menu === u.id && (
                    <div role="menu" className="anim-pop absolute right-0 top-10 z-20 w-[190px] rounded-xl border border-line bg-white p-1 shadow-lg">
                      <button role="menuitem" onClick={() => { setPanel(u); setMenu(null) }} className="w-full rounded-lg px-3 py-2 text-left text-[14px] hover:bg-side">View details</button>
                      <button role="menuitem" onClick={() => { setCancelOne(u); setMenu(null) }} className="w-full rounded-lg px-3 py-2 text-left text-[14px] text-[#c62828] hover:bg-[#fff5f5]">Cancel this call</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {upcoming.length === 0 && <p className="px-5 py-8 text-center text-[14px] text-muted">No upcoming calls.</p>}
          </div>
          {upcoming.length > 0 && (
            <div className="mt-6 flex justify-center">
              <Btn variant="danger" onClick={() => setCancelAll(true)} className="h-12 px-6 text-[14px]">Cancel all upcoming calls</Btn>
            </div>
          )}
        </div>

        <aside className="space-y-4">
          {touched && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-line p-4"><p className="flex items-start gap-2 text-[13px]"><Icon name="bell" size={14} className="mt-0.5 text-quiet" />Needs your response</p><p className="mt-3 text-[30px] font-semibold">{String(requests.length + brands.length).padStart(2, '0')}</p><p className="mt-1 text-[12px] text-muted">{requests.length} from fans · {brands.length} from brands</p></div>
                <div className="rounded-2xl border border-line p-4"><p className="flex items-start gap-2 text-[13px]"><Icon name="calendar" size={14} className="mt-0.5 text-quiet" />Upcoming this week</p><p className="mt-3 text-[30px] font-semibold">{String(upcoming.length).padStart(2, '0')}</p><p className="mt-1 text-[12px] text-muted">Next: Today, 4:00 PM</p></div>
              </div>
              <div className="rounded-2xl border border-line p-5"><p className="flex items-center gap-2 text-[13px] text-muted"><Icon name="wallet" size={14} />Earned from calls · Oct</p><p className="mt-3 text-[32px] font-semibold">₹24,300</p><p className="mt-1 text-[12px] text-muted">+18% vs September</p></div>
            </>
          )}
          {today && <NextCall call={today} mins={minsToCall} onJoin={() => setLobby(true)} />}
          <div className="flex items-center gap-3 rounded-2xl border border-line p-4 text-[13px]">
            <Icon name="sparkle" size={16} />
            <p className="flex-1">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <button onClick={() => setTab('brands')} className="flex items-center gap-1 text-[13px] font-medium">View all <Icon name="right" size={12} /></button>
          </div>
          {!touched && (
            <div className="rounded-2xl border border-line p-5">
              <h3 className="text-[15px] font-semibold">Your booking link</h3>
              <p className="mt-3 text-[12px] leading-4 text-muted">One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.</p>
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-side px-3 py-2 text-[13px]"><Icon name="link" size={13} /><span className="flex-1">creator.link/aisha</span><button onClick={copyLink} className="rounded-md border border-line bg-white px-3 py-1.5 text-[13px] font-medium">{copied ? 'Copied' : 'Copy'}</button></div>
              <a href="https://creator.link/aisha" onClick={(e) => e.preventDefault()} className="mt-3 flex items-center gap-1 text-[12px] text-muted"><Icon name="external" size={11} />Preview booking page</a>
            </div>
          )}
        </aside>
      </div>

      {panel && <Panel item={panel} onClose={() => setPanel(null)} onAccept={() => accept(panel)} onDecline={() => setDeclining(panel)} />}
      {declining && <DeclineModal r={declining} onClose={() => setDeclining(null)} onConfirm={() => decline(declining)} />}
      {cancelOne && <Confirm title={`Cancel call with ${cancelOne.name.split(' ')[0]}?`} body={`${cancelOne.name.split(' ')[0]} is refunded ${money(cancelOne.price)} automatically and gets your booking link to pick another time.`} confirm="Cancel call" onClose={() => setCancelOne(null)} onConfirm={() => { setUpcoming((u) => u.filter((x) => x.id !== cancelOne.id)); setTouched(true); toast(`Call cancelled · ${cancelOne.name.split(' ')[0]} is refunded ${money(cancelOne.price)}`); setCancelOne(null) }} />}
      {cancelAll && <Confirm title="Cancel all upcoming calls?" body={`All ${upcoming.length} upcoming calls are cancelled and everyone is refunded automatically.`} confirm="Cancel all" onClose={() => setCancelAll(false)} onConfirm={() => { setUpcoming([]); setTouched(true); toast('All upcoming calls cancelled · everyone is refunded'); setCancelAll(false) }} />}
      {lobby && (
        <Overlay onClose={() => setLobby(false)} z={65}>
          <div className="anim-pop w-[420px] rounded-2xl bg-white p-6 text-center shadow-2xl" role="dialog" aria-modal="true" aria-label="Call lobby">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-side"><Icon name="video" size={22} /></span>
            <h2 className="mt-4 text-[20px] font-semibold">You're in the lobby</h2>
            <p className="mt-2 text-[14px] text-muted">{live ? 'Kabir is waiting for you.' : 'Kabir will join at 4:00 PM.'}</p>
            <Btn onClick={() => setLobby(false)} className="mt-6 h-11 w-full text-[14px]">Leave lobby</Btn>
          </div>
        </Overlay>
      )}
    </div>
  )
}
