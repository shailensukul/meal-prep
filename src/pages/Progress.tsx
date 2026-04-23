import { useState } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts'
import { useAuth } from '../contexts/AuthContext'
import { useProgress } from '../hooks/useProgress'
import { phases } from '../data/meals'

export function Progress() {
  const { profile } = useAuth()
  const { weightLogs, bpLogs, calorieLogs, loading } = useProgress()
  const [tab, setTab] = useState<'weight' | 'bp' | 'calories'>('weight')

  const isHis   = profile?.role === 'his'
  const phase   = phases[(profile?.current_phase ?? 1) - 1] ?? phases[0]
  const target  = isHis ? phase.hisKcal : phase.herKcal
  const goalWt  = profile?.goal_weight ?? (isHis ? 75 : 65)
  const startWt = profile?.start_weight ?? (isHis ? 85 : 88)

  // Prepare chart data (oldest → newest)
  const weightData = [...weightLogs].reverse().map(l => ({
    date: formatDate(l.logged_date),
    weight: l.weight_kg,
  }))

  const bpData = [...bpLogs].reverse().map(l => ({
    date: formatDate(l.logged_date),
    systolic: l.systolic,
    diastolic: l.diastolic,
  }))

  const calorieData = [...calorieLogs].reverse().slice(-14).map(l => ({
    date: formatDate(l.log_date),
    total: l.total_kcal,
    breakfast: l.breakfast_kcal,
    lunch: l.lunch_kcal,
    dinner: l.dinner_kcal,
    snacks: l.snacks_kcal,
  }))

  // Summary stats
  const latestWt  = weightLogs[0]?.weight_kg
  const earliestWt = weightLogs[weightLogs.length - 1]?.weight_kg ?? startWt
  const totalLost = latestWt ? +(earliestWt - latestWt).toFixed(1) : 0
  const avgCals   = calorieLogs.length
    ? Math.round(calorieLogs.reduce((s,l) => s + l.total_kcal, 0) / calorieLogs.length)
    : null

  if (loading) return <div className="page"><p style={{ color: 'var(--mid)' }}>Loading…</p></div>

  return (
    <div className="page">
      <div className="page-header">
        <h1>Progress</h1>
        <p>Your journey from {startWt} kg to {goalWt} kg</p>
      </div>

      {/* Summary stats */}
      <div className="stat-grid" style={{ marginBottom: '1.5rem' }}>
        <div className={`stat-card ${isHis ? 'teal' : 'coral'}`}>
          <div className="label">Total lost</div>
          <div className="value">{totalLost > 0 ? totalLost : '—'} {totalLost > 0 ? 'kg' : ''}</div>
          <div className="sub">since start</div>
        </div>
        <div className="stat-card">
          <div className="label">Remaining</div>
          <div className="value">{latestWt ? Math.max(0, +(latestWt - goalWt).toFixed(1)) : '—'} {latestWt ? 'kg' : ''}</div>
          <div className="sub">to goal weight</div>
        </div>
        <div className="stat-card purple">
          <div className="label">Avg calories</div>
          <div className="value">{avgCals ?? '—'}</div>
          <div className="sub">Target {target} kcal</div>
        </div>
        <div className="stat-card">
          <div className="label">Weigh-ins logged</div>
          <div className="value">{weightLogs.length}</div>
          <div className="sub">{bpLogs.length} BP · {calorieLogs.length} cal</div>
        </div>
      </div>

      {/* Tab selector */}
      <div className="phase-toggle" style={{ marginBottom: '1.5rem' }}>
        {(['weight', 'bp', 'calories'] as const).map(t => (
          <button key={t} className={`phase-btn${tab===t?' active':''}`} onClick={() => setTab(t)}>
            {t === 'weight' ? 'Weight' : t === 'bp' ? 'Blood pressure' : 'Calories'}
          </button>
        ))}
      </div>

      {/* Weight chart */}
      {tab === 'weight' && (
        <div className="chart-section">
          <h3>Weight over time</h3>
          {weightData.length === 0 ? (
            <EmptyState message="No weight logs yet — log your first weigh-in from the dashboard" />
          ) : (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={weightData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--mid)' }} />
                  <YAxis domain={['auto', 'auto']} tick={{ fontSize: 12, fill: 'var(--mid)' }} unit=" kg" />
                  <Tooltip formatter={(v: number) => [`${v} kg`, 'Weight']} />
                  <ReferenceLine y={goalWt} stroke="var(--teal)" strokeDasharray="6 3"
                    label={{ value: `Goal ${goalWt}kg`, position: 'right', fontSize: 11, fill: 'var(--teal)' }} />
                  <Line type="monotone" dataKey="weight" stroke={isHis ? 'var(--teal)' : 'var(--coral)'}
                    strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          <div style={{ marginTop: '1rem' }}>
            <RecentLogs
              entries={weightLogs.slice(0, 8).map(l => ({
                date: l.logged_date,
                value: `${l.weight_kg} kg`,
                color: isHis ? 'var(--teal-d)' : 'var(--coral-d)',
              }))}
            />
          </div>
        </div>
      )}

      {/* BP chart */}
      {tab === 'bp' && (
        <div className="chart-section">
          <h3>Blood pressure over time</h3>
          {bpData.length === 0 ? (
            <EmptyState message="No blood pressure logs yet — log from the dashboard" />
          ) : (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={bpData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--mid)' }} />
                  <YAxis domain={[50, 180]} tick={{ fontSize: 12, fill: 'var(--mid)' }} unit=" mmHg" />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 13 }} />
                  <ReferenceLine y={120} stroke="#E24B4A" strokeDasharray="4 2"
                    label={{ value: 'Sys target 120', position: 'right', fontSize: 11, fill: '#E24B4A' }} />
                  <ReferenceLine y={80} stroke="#185FA5" strokeDasharray="4 2"
                    label={{ value: 'Dia target 80', position: 'right', fontSize: 11, fill: '#185FA5' }} />
                  <Line type="monotone" dataKey="systolic"  name="Systolic"  stroke="#E24B4A" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="diastolic" name="Diastolic" stroke="#185FA5" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          <div style={{ marginTop: '1rem' }}>
            <RecentLogs
              entries={bpLogs.slice(0, 8).map(l => ({
                date: l.logged_date,
                value: `${l.systolic}/${l.diastolic} mmHg`,
                color: 'var(--dark)',
              }))}
            />
          </div>
        </div>
      )}

      {/* Calories chart */}
      {tab === 'calories' && (
        <div className="chart-section">
          <h3>Daily calorie intake (last 14 days)</h3>
          {calorieData.length === 0 ? (
            <EmptyState message="No calorie logs yet — log from the dashboard" />
          ) : (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={calorieData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--mid)' }} />
                  <YAxis tick={{ fontSize: 12, fill: 'var(--mid)' }} unit=" kcal" />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 13 }} />
                  <ReferenceLine y={target} stroke="var(--teal)" strokeDasharray="6 3"
                    label={{ value: `Target ${target}`, position: 'right', fontSize: 11, fill: 'var(--teal)' }} />
                  <Bar dataKey="breakfast" name="Breakfast" stackId="a" fill="#1D9E75" radius={[0,0,0,0]} />
                  <Bar dataKey="lunch"     name="Lunch"     stackId="a" fill="#185FA5" />
                  <Bar dataKey="dinner"    name="Dinner"    stackId="a" fill="#534AB7" />
                  <Bar dataKey="snacks"    name="Snacks"    stackId="a" fill="#BA7517" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          <div style={{ marginTop: '1rem' }}>
            <RecentLogs
              entries={calorieLogs.slice(0, 8).map(l => ({
                date: l.log_date,
                value: `${l.total_kcal} kcal`,
                color: l.total_kcal <= target ? 'var(--teal-d)' : 'var(--coral-d)',
              }))}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--gray)', borderRadius: 8, color: 'var(--mid)', fontSize: 14 }}>
      {message}
    </div>
  )
}

function RecentLogs({ entries }: { entries: { date: string; value: string; color: string }[] }) {
  if (!entries.length) return null
  return (
    <div className="log-recent">
      <div style={{ fontSize: 13, color: 'var(--mid)', marginBottom: 8, fontWeight: 500 }}>Recent logs</div>
      {entries.map((e, i) => (
        <div key={i} className="log-entry">
          <span className="log-entry-date">{formatDate(e.date)}</span>
          <span className="log-entry-val" style={{ color: e.color }}>{e.value}</span>
        </div>
      ))}
    </div>
  )
}

function formatDate(iso: string) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })
}
