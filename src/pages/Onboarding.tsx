import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import type { Role } from '../types'

export function Onboarding() {
  const { profile, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState<Role | null>(profile?.role ?? null)
  const [startWeight, setStartWeight] = useState(profile?.role === 'his' ? '85' : '88')
  const [goalWeight, setGoalWeight]   = useState(profile?.role === 'his' ? '75' : '65')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    if (!role) return
    setSaving(true)
    await updateProfile({
      role,
      start_weight: parseFloat(startWeight),
      goal_weight:  parseFloat(goalWeight),
      current_phase: 1,
      plan_start: new Date().toISOString().split('T')[0],
    })
    setSaving(false)
    navigate('/')
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', padding: '2rem 1rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
      <div className="card onboard-card" style={{ maxWidth: 460, width: '100%', marginTop: '3rem' }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Welcome — let's set up your profile</h2>
        <p style={{ fontSize: 14, color: 'var(--mid)', marginBottom: '1.5rem' }}>Tell us which plan you're on so we can personalise your dashboard.</p>

        <label style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 8 }}>Which plan are you on?</label>
        <div className="role-grid">
          <div className={`role-card ${role === 'his' ? 'selected-his' : ''}`} onClick={() => { setRole('his'); setStartWeight('85'); setGoalWeight('75') }}>
            <h3 style={{ color: role === 'his' ? 'var(--teal-d)' : 'var(--dark)' }}>His plan</h3>
            <p>85 kg → 75 kg<br/>2-phase plan</p>
          </div>
          <div className={`role-card ${role === 'hers' ? 'selected-hers' : ''}`} onClick={() => { setRole('hers'); setStartWeight('88'); setGoalWeight('65') }}>
            <h3 style={{ color: role === 'hers' ? 'var(--coral-d)' : 'var(--dark)' }}>Her plan</h3>
            <p>88 kg → 65 kg<br/>3-phase plan</p>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Starting weight (kg)</label>
            <input type="number" step="0.1" value={startWeight} onChange={e => setStartWeight(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Goal weight (kg)</label>
            <input type="number" step="0.1" value={goalWeight} onChange={e => setGoalWeight(e.target.value)} />
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleSave} disabled={!role || saving} style={{ width: '100%', justifyContent: 'center' }}>
          {saving ? 'Saving…' : 'Get started'}
        </button>
      </div>
    </div>
  )
}
