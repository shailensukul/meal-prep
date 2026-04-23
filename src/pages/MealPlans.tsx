import { useState } from 'react'
import { sharedPlanPhase1, sharedPlanPhase2, phases } from '../data/meals'
import type { Meal, DayPlan } from '../types'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
type Day = typeof DAYS[number]

// ── His plan ──────────────────────────────────────────────────────────────────
export function HisMealPlan() {
  const [phase, setPhase] = useState(1)
  const [day, setDay] = useState<Day>('Mon')

  const plan = phase === 1 ? sharedPlanPhase1 : sharedPlanPhase2
  const phaseInfo = phases[phase - 1]
  const dayData = plan.find(d => d.day === day)
  const dayKcal = dayData?.meals.reduce((s, m) => s + (m.isOptional ? 0 : m.hisKcal), 0) ?? 0

  return (
    <div className="page">
      <div className="page-header">
        <h1>His meal plan</h1>
        <p>85 kg → 75 kg · 2-phase plan</p>
      </div>

      <PhaseInfoBanner phaseInfo={phaseInfo} kcal={phaseInfo.hisKcal} deficit={phaseInfo.hisDeficit} color="teal" />

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div className="phase-toggle" style={{ marginBottom: 0 }}>
          <button className={`phase-btn${phase===1?' active':''}`} onClick={() => setPhase(1)}>Phase 1 — 85 kg</button>
          <button className={`phase-btn${phase===2?' active':''}`} onClick={() => setPhase(2)}>Phase 2 — 80 kg</button>
        </div>
        <span className="badge badge-teal">Day total: {dayKcal} kcal</span>
      </div>

      <div className="day-tabs">
        {DAYS.map(d => <button key={d} className={`day-btn${day===d?' active':''}`} onClick={() => setDay(d)}>{d}</button>)}
      </div>

      {dayData?.meals.map((m, i) => <IndividualMealCard key={i} meal={m} serve={m.hisServe} kcal={m.hisKcal} />)}
    </div>
  )
}

// ── Her plan ──────────────────────────────────────────────────────────────────
// Her plan has 3 phases. Phase 1 & 2 use the shared data.
// Phase 3 is slightly adjusted — same structure, slightly larger portions.
function buildPhase3(base: DayPlan[]): DayPlan[] {
  return base.map(day => ({
    ...day,
    meals: day.meals.map(m => ({
      ...m,
      herServe: m.herServe,
      herKcal: Math.round(m.herKcal * 1.06),
    })),
  }))
}

export function HerMealPlan() {
  const [phase, setPhase] = useState(1)
  const [day, setDay] = useState<Day>('Mon')

  const plans: DayPlan[][] = [sharedPlanPhase1, sharedPlanPhase2, buildPhase3(sharedPlanPhase2)]
  const plan = plans[phase - 1]
  const phaseLabels = ['Phase 1 — 88 kg', 'Phase 2 — 80 kg', 'Phase 3 — 72 kg']
  const phaseKcals  = [1450, 1600, 1700]
  const phaseDeficits = [600, 500, 400]

  const phaseInfo = {
    phase, label: ['Aggressive cut', 'Moderate cut', 'Gentle finish'][phase - 1],
    startWeight: [88, 80, 72][phase - 1],
    targetWeight: [80, 72, 65][phase - 1],
    hisKcal: phaseKcals[phase - 1], herKcal: phaseKcals[phase - 1],
    hisDeficit: phaseDeficits[phase - 1], herDeficit: phaseDeficits[phase - 1],
    rate: ['~0.65 kg/week', '~0.55 kg/week', '~0.45 kg/week'][phase - 1],
    duration: ['~12 weeks', '~15 weeks', '~16 weeks'][phase - 1],
  }

  const dayData = plan.find(d => d.day === day)
  const dayKcal = dayData?.meals.reduce((s, m) => s + (m.isOptional ? 0 : m.herKcal), 0) ?? 0

  return (
    <div className="page">
      <div className="page-header">
        <h1>Her meal plan</h1>
        <p>88 kg → 65 kg · 3-phase plan</p>
      </div>

      <PhaseInfoBanner phaseInfo={phaseInfo} kcal={phaseKcals[phase - 1]} deficit={phaseDeficits[phase - 1]} color="coral" />

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div className="phase-toggle" style={{ marginBottom: 0 }}>
          {phaseLabels.map((l, i) => (
            <button key={i} className={`phase-btn${phase===i+1?' active':''}`} onClick={() => setPhase(i+1)}>{l}</button>
          ))}
        </div>
        <span className="badge badge-coral">Day total: {dayKcal} kcal</span>
      </div>

      <div className="day-tabs">
        {DAYS.map(d => <button key={d} className={`day-btn${day===d?' active':''}`} onClick={() => setDay(d)}>{d}</button>)}
      </div>

      {dayData?.meals.map((m, i) => <IndividualMealCard key={i} meal={m} serve={m.herServe} kcal={m.herKcal} />)}
    </div>
  )
}

// ── Shared sub-components ─────────────────────────────────────────────────────

function PhaseInfoBanner({ phaseInfo, kcal, deficit, color }: {
  phaseInfo: { label: string; startWeight: number; targetWeight: number; rate: string; duration: string }
  kcal: number; deficit: number; color: 'teal' | 'coral'
}) {
  const bg = color === 'teal' ? 'var(--teal-l)' : 'var(--coral-l)'
  const fg = color === 'teal' ? 'var(--teal-d)'  : 'var(--coral-d)'
  return (
    <div style={{ background: bg, borderRadius: 8, padding: '12px 16px', marginBottom: '1.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {[
        ['Target', `${kcal} kcal/day`],
        ['Deficit', `~${deficit} kcal/day`],
        ['Rate', phaseInfo.rate],
        ['Duration', phaseInfo.duration],
        ['Range', `${phaseInfo.startWeight} → ${phaseInfo.targetWeight} kg`],
      ].map(([label, val]) => (
        <div key={label}>
          <div style={{ fontSize: 11, color: fg, opacity: 0.7, marginBottom: 1 }}>{label}</div>
          <div style={{ fontSize: 14, fontWeight: 500, color: fg }}>{val}</div>
        </div>
      ))}
    </div>
  )
}

function IndividualMealCard({ meal, serve, kcal }: { meal: Meal; serve: string; kcal: number }) {
  return (
    <div className={`meal-card${meal.isOptional ? ' optional' : ''}${meal.isMeatFree ? ' meatfree' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <div>
          <span className="meal-type">{meal.type}</span>
          {meal.isOptional && <span className="optional-label" style={{ marginLeft: 8 }}>only if hungry</span>}
          {meal.isMeatFree && <span className="meatfree-label" style={{ marginLeft: 8 }}>meat-free</span>}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--dark)' }}>{kcal} kcal</span>
      </div>
      <div className="meal-name">{meal.name}</div>
      <div className="meal-desc">{meal.description}</div>
      <div style={{ marginTop: 8, fontSize: 13 }}>
        <strong style={{ fontWeight: 500 }}>Serve:</strong>{' '}
        <span style={{ color: 'var(--mid)' }}>{serve}</span>
      </div>
      <div className="meal-macros" style={{ marginTop: 6 }}>
        <span className="macro-chip">P {meal.protein}g</span>
        <span className="macro-chip">C {meal.carbs}g</span>
        <span className="macro-chip">F {meal.fat}g</span>
        {meal.notes && <span className="macro-chip" style={{ color: 'var(--mid)', fontStyle: 'italic' }}>{meal.notes}</span>}
      </div>
    </div>
  )
}
