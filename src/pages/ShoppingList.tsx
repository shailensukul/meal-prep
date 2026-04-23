import { useState, useEffect } from 'react'
import { shoppingItems, shoppingCategories } from '../data/shopping'

const STORAGE_KEY = 'diet-tracker-shopping-checked'

export function ShoppingList() {
  const [checked, setChecked] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? new Set(JSON.parse(stored)) : new Set()
    } catch { return new Set() }
  })
  const [filter, setFilter] = useState<'all' | 'his' | 'hers'>('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...checked]))
  }, [checked])

  function toggle(id: string) {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  function clearAll()  { setChecked(new Set()) }
  function checkAll()  { setChecked(new Set(shoppingItems.map(i => i.id))) }

  const filtered = shoppingItems.filter(item => {
    if (filter === 'his'  && item.hisQty  === '—') return false
    if (filter === 'hers' && item.herQty  === '—') return false
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const checkedCount = shoppingItems.filter(i => checked.has(i.id)).length
  const totalCount   = shoppingItems.length

  return (
    <div className="page">
      <div className="page-header">
        <h1>Shopping list</h1>
        <p>Combined weekly shop for both plans · {checkedCount}/{totalCount} items checked</p>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ height: 6, background: 'var(--gray)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${Math.round((checkedCount/totalCount)*100)}%`, background: 'var(--teal)', borderRadius: 99, transition: 'width 0.3s' }} />
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
        <input
          type="search" placeholder="Search items…" value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: '1 1 200px', padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 14 }}
        />
        <div style={{ display: 'flex', gap: 4 }}>
          {(['all','his','hers'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`btn btn-sm${filter===f?' btn-primary':''}`}>
              {f === 'all' ? 'Both' : f === 'his' ? 'His' : 'Hers'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
          <button className="btn btn-sm" onClick={clearAll}>Clear all</button>
          <button className="btn btn-sm" onClick={checkAll}>Check all</button>
        </div>
      </div>

      {/* Categories */}
      {shoppingCategories.map(cat => {
        const catItems = filtered.filter(i => i.category === cat)
        if (!catItems.length) return null
        return (
          <div key={cat} className="shopping-category">
            <div className="shopping-cat-header">
              {cat}
              <span style={{ float: 'right', fontWeight: 400 }}>
                {catItems.filter(i => checked.has(i.id)).length}/{catItems.length}
              </span>
            </div>
            {catItems.map(item => (
              <div key={item.id} className={`shopping-item${checked.has(item.id) ? ' checked' : ''}`} onClick={() => toggle(item.id)}>
                <div className="shopping-check">
                  <svg fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="shopping-item-name">{item.name}</div>
                  {item.notes && <div className="shopping-item-note">{item.notes}</div>}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="shopping-item-qty">{item.combinedQty}</div>
                  {item.hisQty !== item.combinedQty && item.hisQty !== 'share' && (
                    <div style={{ fontSize: 11, color: 'var(--mid)' }}>
                      {item.hisQty !== '—' && <span style={{ color: 'var(--teal-d)' }}>H: {item.hisQty}</span>}
                      {item.hisQty !== '—' && item.herQty !== '—' && ' · '}
                      {item.herQty !== '—' && <span style={{ color: 'var(--coral-d)' }}>W: {item.herQty}</span>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}
