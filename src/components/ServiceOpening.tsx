export default function ServiceOpening({ children }: { children: React.ReactNode }) {
  return <p className="service-answer-first">
    {process.env.VERCEL_ENV !== 'production' && <span className="service-copy-review">[DRAFT: Joe to approve] </span>}
    {children}
  </p>
}
