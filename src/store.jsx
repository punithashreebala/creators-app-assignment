import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

const saved = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const defaultHours = () => ({
  Monday: { on: true, ranges: [['10:00', '13:00'], ['15:00', '18:00']] },
  Tuesday: { on: true, ranges: [['10:00', '13:00'], ['14:00', '18:00']] },
  Wednesday: { on: true, ranges: [['10:00', '18:00']] },
  Thursday: { on: true, ranges: [['11:00', '13:00'], ['14:00', '18:00']] },
  Friday: { on: true, ranges: [['10:00', '16:00']] },
  Saturday: { on: true, ranges: [['11:00', '14:00']] },
  Sunday: { on: false, ranges: [['10:00', '18:00']] },
})

const initialRequests = [
  { id: 'r1', name: 'Priya Sharma', handle: '@priya.wellness', note: 'First-time booking', kind: 'video', mins: 30, price: 1500, when: 'Thu, Oct 8 · 4:00 – 4:30 PM', whenLong: 'Thu, Oct 8 · 4:00 – 4:30 PM IST', respond: 'Respond in 22h', clash: true, message: 'Excited to chat about my wellness routine — first time booking!', longMessage: 'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.', since: 'Aug 2026' },
  { id: 'r2', name: 'Rohan Mehta', handle: '@rohan.lifts', note: 'Booked 2 calls before', kind: 'voice', mins: 15, price: 800, when: 'Fri, Oct 9 · 11:00 – 11:15 AM', whenLong: 'Fri, Oct 9 · 11:00 – 11:15 AM IST', respond: 'Respond in 40h', clash: false, message: 'Quick fitness Q&A, following up on your last reel.', longMessage: 'Quick fitness Q&A, following up on your last reel.', since: 'Jun 2026' },
]

const initialUpcoming = [
  { id: 'u1', name: 'Kabir Singh', kind: 'video', mins: 30, price: 1500, time: '4:00 – 4:30 PM', day: 'TODAY', date: 5, today: true },
  { id: 'u2', name: 'Ananya Rao', kind: 'voice', mins: 15, price: 800, time: '6:00 – 6:15 PM', day: 'WED', date: 7 },
  { id: 'u3', name: 'Meera Iyer', kind: 'video', mins: 30, price: 1500, time: '12:00 – 12:30 PM', day: 'SAT', date: 10 },
]

const brandRequests = [
  { id: 'b1', name: 'Zomato', handle: '@zomato', note: 'Brand collaboration', kind: 'video', mins: 30, price: 5000, when: 'Mon, Oct 12 · 11:00 – 11:30 AM', respond: 'Respond in 30h', message: 'We would love to discuss a sponsored series with you.', longMessage: 'We would love to discuss a sponsored series with you.' },
  { id: 'b2', name: 'Lenskart', handle: '@lenskart', note: 'Brand collaboration', kind: 'voice', mins: 15, price: 3000, when: 'Tue, Oct 13 · 3:00 – 3:15 PM', respond: 'Respond in 44h', message: 'Quick intro call about our new eyewear drop.', longMessage: 'Quick intro call about our new eyewear drop.' },
]

export function StoreProvider({ children }) {
  const [user, setUserState] = useState(() => saved('creators-user', null))
  const [accounts, setAccounts] = useState(() => saved('creators-accounts', {}))
  const [requests, setRequests] = useState(initialRequests)
  const [brands, setBrands] = useState(brandRequests)
  const [upcoming, setUpcoming] = useState(initialUpcoming)
  const [hours, setHours] = useState(defaultHours)
  const [savedHours, setSavedHours] = useState(defaultHours)
  const [unavailable, setUnavailable] = useState([{ id: 'x1', start: 15, end: 18, note: 'Travelling' }])
  const [rules, setRules] = useState({ gap: '15 min', notice: '24 hours', ahead: '30 days ahead' })
  const [prices, setPrices] = useState({ video: 1500, voice: 800 })
  const [bookingsReady, setBookingsReady] = useState(() => saved('creators-bookings-ready', false))
  const [minsToCall, setMinsToCall] = useState(135)
  const [toasts, setToasts] = useState([])
  const [dismissed, setDismissed] = useState({})
  const [touched, setTouched] = useState(false)

  const setUser = useCallback((u) => {
    setUserState(u)
    if (u) localStorage.setItem('creators-user', JSON.stringify(u))
    else localStorage.removeItem('creators-user')
  }, [])

  const register = useCallback((key, data) => {
    setAccounts((a) => {
      const next = { ...a, [key]: data }
      localStorage.setItem('creators-accounts', JSON.stringify(next))
      return next
    })
  }, [])

  const markBookingsReady = useCallback(() => {
    setBookingsReady(true)
    localStorage.setItem('creators-bookings-ready', 'true')
  }, [])

  const toast = useCallback((message, opts = {}) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, message, ...opts }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), opts.duration ?? 4500)
    return id
  }, [])
  const closeToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const signOut = useCallback(() => setUser(null), [setUser])

  const value = useMemo(
    () => ({ user, setUser, accounts, register, signOut, requests, setRequests, brands, setBrands, upcoming, setUpcoming, hours, setHours, savedHours, setSavedHours, unavailable, setUnavailable, rules, setRules, prices, setPrices, bookingsReady, markBookingsReady, minsToCall, setMinsToCall, toasts, toast, closeToast, dismissed, setDismissed, touched, setTouched }),
    [user, setUser, accounts, register, signOut, requests, brands, upcoming, hours, savedHours, unavailable, rules, prices, bookingsReady, markBookingsReady, minsToCall, toasts, toast, closeToast, dismissed, touched],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
