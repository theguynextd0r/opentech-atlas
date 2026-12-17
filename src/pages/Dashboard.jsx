import { Link } from 'react-router-dom'

const stats = [
  { label: 'Assignments completed', value: 0 },
  { label: 'IT support', value: 0 },
  { label: 'Cybersecurity', value: 0 },
  { label: 'Reports produced', value: 0 },
]

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to OpenTech Atlas</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Practise realistic IT support and cybersecurity assignments, document
        your work like a professional, and build a portfolio of evidence.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-slate-200 bg-white p-4"
          >
            <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
            <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Link
          to="/it-support"
          className="rounded-lg border border-slate-200 bg-white p-6 hover:border-blue-500"
        >
          <h2 className="text-lg font-semibold">IT Support Path</h2>
          <p className="mt-1 text-sm text-slate-600">
            Help desk, Windows, networking, Active Directory and Microsoft 365.
          </p>
        </Link>
        <Link
          to="/cybersecurity"
          className="rounded-lg border border-slate-200 bg-white p-6 hover:border-blue-500"
        >
          <h2 className="text-lg font-semibold">Cybersecurity Path</h2>
          <p className="mt-1 text-sm text-slate-600">
            Alert investigation, phishing, log analysis and incident reporting.
          </p>
        </Link>
      </div>

      <p className="mt-8 rounded-md bg-amber-50 p-4 text-sm text-amber-900">
        All assignments on OpenTech Atlas are training exercises. Simulated work
        is not employment experience.
      </p>
    </div>
  )
}