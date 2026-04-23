import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../hooks/useProgress'
import { phases } from '../data/meals'

export function Dashboard() {
  const { profile } = useAuth()
  const { latestWeight, latestBp, avgCalories7d, logWeight, logBp, logCalories, loading } = useProgress()
  const [wt, setWt] = useState('')
  const [sys, setSys] = useState(''); const [dia, setDia] = useState('')
  const [bk, setBk] = useState(''); const [lu, setLu] = useState(''); const [di, setDi] = useState(''); const [sn, setSn] = useState('')
  const [saving, setSaving] = useState<string | null>(null)
  const [saved, setSaved]   = useState<string | null>(null)

  const phase = phases[(profile?.current_phase ?? 1) - 1] ?? phases[0]
  const isHis = profile?.role === 'his'
  const target = isHis ? phase.hisKcal : phase.herKcal
  const startWt = profile?.start_weight ?? (isHis ? 85 : 88)
  const goalWt  = profile?.goal_weight  ?? (isHis ? 75 : 65)
  const current = latestWeight ?? startWt
  const lost    = Math.max(0, +(startWt - current).toFixed(1))
  const remaining = Math.max(0, +(current - goalWt).toFixed(1))
  const pct = Math.min(100, Math.round((lost / (startWt - goalWt)) * 100))

  async function save(key: string, fn: () => Promise<unknown>) {
    setSaving(key)
    await fn()
    setSaved(key)
    setSaving(null)
    setTimeout(() => setSaved(null), 2000)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Good {greeting()}, {profile?.display_name?.split(' ')[0] ?? 'there'}</h1>
        <p>Phase {profile?.current_phase ?? 1} — {phase.label} · Target {target} kcal/day</p>
      </div>

      {/* Progress bar */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 500 }}>Goal progress</span>
          <span style={{ fontSize: 13, color: 'var(--mid)' }}>{lost} kg lost · {remaining} kg to go</span>
        </div>
        <div style={{ height: 10, background: 'var(--gray)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: 'var(--teal)', borderRadius: 99, transition: 'width 0.5s' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <span style={{ fontSize: 12, color: 'var(--mid)' }}>{startWt} kg</span>
          <span style={{ fontSize: 12, color: 'var(--teal)', fontWeight: 500 }}>{pct}% complete</span>
          <span style={{ fontSize: 12, color: 'var(--mid)' }}>{goalWt} kg</span>
        </div>
      </div>

      {/* Stats */}
      {!loading && (
        <div className="stat-grid" style={{ marginBottom: '1.5rem' }}>
          <div className={`stat-card ${isHis ? 'teal' : 'coral'}`}>
            <div className="label">Current weight</div>
            <div className="value">{latestWeight ?? '—'} {latestWeight ? 'kg' : ''}</div>
            <div className="sub">Last log</div>
          </div>
          <div className="stat-card">
            <div className="label">Blood pressure</div>
            <div className="value" style={{ fontSize: 18 }}>{latestBp ?? '—'}</div>
            <div className="sub">mmHg · last log</div>
          </div>
          <div className="stat-card purple">
            <div className="label">Avg calories (7d)</div>
            <div className="value">{avgCalories7d ?? '—'}</div>
            <div className="sub">Target: {target} kcal</div>
          </div>
          <div className="stat-card">
            <div className="label">Phase</div>
            <div className="value" style={{ fontSize: 18 }}>{profile?.current_phase ?? 1} of {isHis ? 2 : 3}</div>
            <div className="sub">{phase.rate}</div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1rem' }}>

        {/* Log weight */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Log today's weight</h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <input type="number" step="0.1" placeholder="kg e.g. 84.2" value={wt} onChange={e => setWt(e.target.value)}
              style={{ flex: 1, padding: '9px 12px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14 }} />
            <button className="btn btn-primary btn-sm" disabled={!wt || saving === 'wt'}
              onClick={() => save('wt', () => logWeight(parseFloat(wt)))}>
              {saving === 'wt' ? '…' : saved === 'wt' ? '✓' : 'Save'}
            </button>
          </div>
        </div>

        {/* Log BP */}
        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Log blood pressure</h3>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="number" placeholder="Sys" value={sys} onChange={e => setSys(e.target.value)}
              style={{ flex: 1, padding: '9px 8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14 }} />
            <span style={{ color: 'var(--mid)' }}>/</span>
            <input type="number" placeholder="Dia" value={dia} onChange={e => setDia(e.target.value)}
              style={{ flex: 1, padding: '9px 8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14 }} />
            <button className="btn btn-primary btn-sm" disabled={!sys || !dia || saving === 'bp'}
              onClick={() => save('bp', () => logBp(parseInt(sys), parseInt(dia)))}>
              {saving === 'bp' ? '…' : saved === 'bp' ? '✓' : 'Save'}
            </button>
          </div>
        </div>

        {/* Log calories */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Log today's calories</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px,1fr))', gap: 8, marginBottom: 10 }}>
            {[['Breakfast', bk, setBk], ['Lunch', lu, setLu], ['Dinner', di, setDi], ['Snacks', sn, setSn]].map(([label, val, setter]) => (
              <div key={label as string}>
                <div style={{ fontSize: 12, color: 'var(--mid)', marginBottom: 4 }}>{label as string}</div>
                <input type="number" placeholder="kcal" value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14 }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 14, color: 'var(--mid)' }}>
              Total: <strong style={{ color: 'var(--dark)' }}>
                {[bk,lu,di,sn].reduce((s,v) => s + (parseInt(v)||0), 0)} kcal
              </strong> / {target} target
            </span>
            <button className="btn btn-primary btn-sm" disabled={saving === 'cal'}
              onClick={() => save('cal', () => logCalories({
                breakfast_kcal: parseInt(bk)||0, lunch_kcal: parseInt(lu)||0,
                dinner_kcal: parseInt(di)||0, snacks_kcal: parseInt(sn)||0,
              }))}>
              {saving === 'cal' ? '…' : saved === 'cal' ? '✓ Saved' : 'Save calories'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div style={{ marginTop: '1.5rem', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Link to="/shared-plan" className="btn btn-sm">View shared meal plan</Link>
        <Link to="/shopping" className="btn btn-sm">Shopping list</Link>
        <Link to="/progress" className="btn btn-sm">Progress charts</Link>
      </div>
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
