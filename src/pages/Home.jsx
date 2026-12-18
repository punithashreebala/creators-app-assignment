import { useStore } from '../store.jsx'

export default function Home() {
  const { user } = useStore()
  const h = new Date().getHours()
  const greeting = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  const bar = (w, c = '#ddd9d3', h = 8) => <div className="rounded-full" style={{ width: w, height: h, background: c }} />
  return (
    <div className="px-[34px] pb-16 pt-[30px]">
      <h1 className="text-[24px] font-semibold">{greeting}, {user.firstName}</h1>
      <p className="mt-6 text-[14px] text-muted">Here's what's happening with your page today.</p>
      <div className="mt-8 grid grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[110px] space-y-3 rounded-2xl border border-line p-5">{bar(90)}{bar(60, '#e8e6ee', 20)}</div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {[0, 1].map((i) => (
          <div key={i} className="h-[380px] space-y-3 rounded-2xl border border-line p-5">
            {bar(320)}{bar(220, '#e8e6ee')}{bar(320, '#e8e6ee')}{bar(220, '#e8e6ee')}{bar(320, '#e8e6ee')}{bar(220, '#e8e6ee')}
          </div>
        ))}
      </div>
    </div>
  )
}
