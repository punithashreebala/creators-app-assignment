import { useParams } from 'react-router-dom'

export default function Soon() {
  const { page } = useParams()
  const title = page.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return (
    <div className="px-[34px] pt-[30px]">
      <h1 className="text-[24px] font-semibold">{title}</h1>
      <p className="mt-1 text-[14px] text-muted">This section isn't part of the assignment flows yet.</p>
    </div>
  )
}
