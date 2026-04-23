import { useState } from 'react'
import { sharedPlanPhase1, sharedPlanPhase2 } from '../data/meals'
import type { Meal } from '../types'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

export function SharedMealPlan() {
  const [phase, setPhase] = useState(1)
  const [day, setDay]     = useState<typeof DAYS[number]>('Mon')

  const plan = phase === 1 ? sharedPlanPhase1 : sharedPlanPhase2
  const dayData = plan.find(d => d.day === day)

  const dayKcalHis  = dayData?.meals.reduce((s,m) => s + (m.isOptional ? 0 : m.hisKcal), 0) ?? 0
  const dayKcalHers = dayData?.meals.reduce((s,m) => s + (m.isOptional ? 0 : m.herKcal), 0) ?? 0

  return (
    <div className="page">
      <div className="page-header">
        <h1>Shared meal plan</h1>
        <p>Same dish every meal — portions highlighted in teal (his) and coral (hers)</p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div className="phase-toggle" style={{ marginBottom: 0 }}>
          <button className={`phase-btn${phase===1?' active':''}`} onClick={() => setPhase(1)}>Phase 1 — 85/88 kg</button>
          <button className={`phase-btn${phase===2?' active':''}`} onClick={() => setPhase(2)}>Phase 2 — 80 kg</button>
        </div>
        <div style={{ display: 'flex', gap: 6, fontSize: 13 }}>
          <span className="badge badge-teal">His: {dayKcalHis} kcal</span>
          <span className="badge badge-coral">Hers: {dayKcalHers} kcal</span>
        </div>
      </div>

      <div className="day-tabs">
        {DAYS.map(d => (
          <button key={d} className={`day-btn${day===d?' active':''}`} onClick={() => setDay(d)}>{d}</button>
        ))}
      </div>

      {dayData?.meals.map((meal, i) => <MealCard key={i} meal={meal} />)}

      {day === 'Mon' && (
        <div style={{ marginTop: '1rem', padding: '10px 14px', background: 'var(--teal-l)', borderRadius: 8, fontSize: 13, color: 'var(--teal-d)' }}>
          Meat-free Monday — lunch is chickpea salad, dinner is red lentil daal with brown basmati rice
        </div>
      )}
      {(day === 'Sun') && (
        <div style={{ marginTop: '1rem', padding: '10px 14px', background: 'var(--amber-l)', borderRadius: 8, fontSize: 13, color: 'var(--amber)' }}>
          Sunday batch cook: pearl barley in low-sodium stock (35 min) + chicken curry — covers Mon–Fri meals
        </div>
      )}
    </div>
  )
}

function MealCard({ meal }: { meal: Meal }) {
  const sameServe = meal.hisServe === meal.herServe

  return (
    <div className={`meal-card${meal.isOptional ? ' optional' : ''}${meal.isMeatFree ? ' meatfree' : ''}`}>
      <div className="meal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
        <div>
          <span className="meal-type">{meal.type}</span>
          {meal.isOptional && <span className="optional-label" style={{ marginLeft: 8 }}>only if hungry</span>}
          {meal.isMeatFree && <span className="meatfree-label" style={{ marginLeft: 8 }}>meat-free</span>}
        </div>
        <div style={{ textAlign: 'right' }}>
          {!sameServe ? (
            <>
              <span className="badge badge-teal" style={{ marginRight: 4 }}>{meal.hisKcal} kcal</span>
              <span className="badge badge-coral">{meal.herKcal} kcal</span>
            </>
          ) : (
            <span className="badge" style={{ background: 'var(--gray)', color: 'var(--gray-d)' }}>{meal.hisKcal} kcal</span>
          )}
        </div>
      </div>

      <div className="meal-name">{meal.name}</div>
      <div className="meal-desc">{meal.description}</div>

      <div className="meal-serves">
        {sameServe ? (
          <span className="serve-pill" style={{ background: 'var(--gray)', color: 'var(--gray-d)', border: '1px solid var(--border)' }}>
            Both: {meal.hisServe}
          </span>
        ) : (
          <>
            <span className="serve-pill serve-his">His: {meal.hisServe}</span>
            <span className="serve-pill serve-hers">Hers: {meal.herServe}</span>
          </>
        )}
      </div>

      <div className="meal-macros">
        <span className="macro-chip">P {meal.protein}g</span>
        <span className="macro-chip">C {meal.carbs}g</span>
        <span className="macro-chip">F {meal.fat}g</span>
        {meal.notes && <span className="macro-chip" style={{ color: 'var(--mid)', fontStyle: 'italic' }}>{meal.notes}</span>}
      </div>
    </div>
  )
}
