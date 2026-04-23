export function DieticianGuidance() {
  const principles = [
    {
      title: 'Protein first',
      why: 'Prevents muscle loss during a deficit, reduces hunger hormones for 3–4 hours.',
      what: 'Target 1.6–1.8g protein per kg bodyweight. Prioritise at every meal — eggs, chicken, salmon, Greek yoghurt, cottage cheese, legumes. His target: ~150g/day. Her target: ~141g/day.',
    },
    {
      title: 'Fibre-rich carbs only',
      why: 'Slows glucose absorption, improves satiety, supports gut health and blood glucose stability.',
      what: 'Burgen wholemeal bread (GI 39), brown basmati rice, sweet potato, lentils, pearl barley, chickpeas. Avoid white bread, white rice, and pasta.',
    },
    {
      title: 'Plate model at lunch',
      why: 'Builds portion control into the meal without needing to count every calorie.',
      what: '½ plate vegetables or salad · ¼ lean protein · ¼ lower GI carb · small amount of healthy fat. Use a plate under 25cm wide.',
    },
    {
      title: 'No starchy carbs at dinner',
      why: 'Evening insulin sensitivity is lower. Removing dinner carbs is the highest-leverage single change.',
      what: 'Dinner = lean protein + plenty of non-starchy vegetables. Your salad (cos, cucumber, red onion, corn, chickpeas, tomatoes) is a great dinner base. Daal on Mondays is the exception — uses brown rice.',
    },
    {
      title: 'Egg-based breakfasts',
      why: 'Eggs have the highest satiety per calorie of any food. Reduces mid-morning snacking significantly.',
      what: 'Default: 1 slice Burgen + 2 poached eggs + ¼ avocado + cherry tomatoes. Alternatives: veggie omelette, muffin & eggs. High-protein yoghurt + banana as grab-and-go.',
    },
    {
      title: 'Snacks only if genuinely hungry',
      why: 'Constant snacking keeps insulin elevated and slows fat burning between meals.',
      what: 'When you do snack: protein + fibre + colour (fruit/veg). Greek yoghurt + berries + nuts, boiled eggs + crispbreads, cottage cheese + veg, tinned mussels or sardines.',
    },
    {
      title: '30-min morning walk daily',
      why: 'Fasted morning walks use fat as fuel. Adds ~200–300 kcal to daily deficit sustainably.',
      what: 'Walk before breakfast where possible. Aim for 8,000–10,000 steps total daily. At 80kg the body is lighter so slightly more steps are needed to maintain the same deficit.',
    },
    {
      title: 'Meat-free Mondays',
      why: 'Reduces saturated fat intake one day per week. Chickpeas and lentils provide excellent plant protein and fibre.',
      what: 'Lunch: your salad with generous chickpeas as the protein source. Dinner: red lentil daal with brown basmati rice, baby spinach stirred through, 1 tsp olive oil (not ghee), tadka of cumin seeds + mustard seeds + spices.',
    },
    {
      title: 'Sunday batch cooking',
      why: 'Removes daily decision fatigue and ensures healthy meals are always ready to serve.',
      what: 'Cook: (1) pearl barley — 180g dry in low-sodium chicken stock, 35 min, portion into 4–5 containers. (2) Chicken curry — batch for Mon + Sat lunches. Both keep 4–5 days in the fridge.',
    },
    {
      title: 'Recalibrate at checkpoints',
      why: 'TDEE drops as weight falls. Not recalibrating means the deficit shrinks and weight loss stalls.',
      what: 'His checkpoints: 82.5 kg, 80 kg. Her checkpoints: 85 kg, 82.5 kg, 80 kg, 77.5 kg, 75 kg, 72 kg, 70 kg. At 75 kg (his) and 65 kg (hers): shift to maintenance ~2,100–2,200 kcal/day.',
    },
  ]

  const snacks = [
    { name: 'Greek yoghurt + berries + almonds', protein: '150g yoghurt', carb: '80g mixed berries + 15g almonds', kcal: '~220' },
    { name: 'Boiled eggs + crispbread + veg', protein: '2 boiled eggs', carb: '4 Ryvita + capsicum sticks', kcal: '~195' },
    { name: 'Cottage cheese + apple', protein: '150g cottage cheese', carb: '1 medium apple', kcal: '~175' },
    { name: 'Tinned mussels + crispbreads', protein: '85g tin (~18g protein)', carb: '4 crispbreads + cucumber', kcal: '~180' },
    { name: 'Tinned sardines + crispbreads', protein: '95g tin (~22g protein)', carb: '4 crispbreads + cucumber', kcal: '~220' },
    { name: 'Mixed nuts + piece of fruit', protein: '20g mixed nuts', carb: '1 piece fruit', kcal: '~178' },
    { name: 'High-protein yoghurt tub + banana', protein: '150g yoghurt', carb: '½ banana', kcal: '~190' },
  ]

  const phaseTargets = [
    { who: 'His', phase: 1, label: '85→80 kg', kcal: 1500, protein: '150g', carbs: '105g', fat: '53g', duration: '~12 weeks' },
    { who: 'His', phase: 2, label: '80→75 kg', kcal: 1750, protein: '160g', carbs: '125g', fat: '57g', duration: '~15 weeks' },
    { who: 'Hers', phase: 1, label: '88→80 kg', kcal: 1450, protein: '141g', carbs: '116g', fat: '47g', duration: '~12 weeks' },
    { who: 'Hers', phase: 2, label: '80→72 kg', kcal: 1600, protein: '144g', carbs: '136g', fat: '53g', duration: '~15 weeks' },
    { who: 'Hers', phase: 3, label: '72→65 kg', kcal: 1700, protein: '137g', carbs: '163g', fat: '56g', duration: '~16 weeks' },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dietician guidance</h1>
        <p>Professional dietary advice — updated following a dietician review</p>
      </div>

      {/* Phase targets quick ref */}
      <div className="card" style={{ marginBottom: '1.5rem', overflowX: 'auto' }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem' }}>Phase targets quick reference</h3>
        <table style={{ width: '100%', fontSize: 13, borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Who', 'Phase', 'Range', 'Daily kcal', 'Protein', 'Carbs', 'Fat', 'Duration'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '6px 10px', color: 'var(--mid)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {phaseTargets.map((r, i) => (
              <tr key={i} style={{ borderBottom: '0.5px solid var(--border)', background: i%2===0 ? 'transparent' : 'var(--gray)' }}>
                <td style={{ padding: '7px 10px' }}>
                  <span className={`badge ${r.who === 'His' ? 'badge-teal' : 'badge-coral'}`}>{r.who}</span>
                </td>
                <td style={{ padding: '7px 10px' }}>{r.phase}</td>
                <td style={{ padding: '7px 10px' }}>{r.label}</td>
                <td style={{ padding: '7px 10px', fontWeight: 500 }}>{r.kcal}</td>
                <td style={{ padding: '7px 10px' }}>{r.protein}</td>
                <td style={{ padding: '7px 10px' }}>{r.carbs}</td>
                <td style={{ padding: '7px 10px' }}>{r.fat}</td>
                <td style={{ padding: '7px 10px', color: 'var(--mid)' }}>{r.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Principles */}
      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '0.75rem' }}>Key principles</h3>
      <div style={{ marginBottom: '1.5rem' }}>
        {principles.map((p, i) => (
          <details key={i} className="principle-card">
            <summary>
              <span>{p.title}</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </summary>
            <div className="principle-body">
              <p style={{ marginBottom: 6 }}><strong style={{ fontWeight: 500 }}>Why:</strong> {p.why}</p>
              <p><strong style={{ fontWeight: 500 }}>What to do:</strong> {p.what}</p>
            </div>
          </details>
        ))}
      </div>

      {/* Snack ideas */}
      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: '0.75rem' }}>Healthy snack ideas</h3>
      <div style={{ fontSize: 12, color: 'var(--mid)', marginBottom: '0.75rem' }}>
        Formula: protein + carb/colour + healthy fat. Eat only if genuinely hungry.
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        {snacks.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 2 }}>{s.protein} · {s.carb}</div>
            </div>
            <span className="badge badge-amber">{s.kcal}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
