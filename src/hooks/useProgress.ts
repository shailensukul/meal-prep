import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import type { WeightLog, BpLog, CalorieLog } from '../types'

export function useProgress() {
  const { user } = useAuth()
  const [weightLogs, setWeightLogs]   = useState<WeightLog[]>([])
  const [bpLogs, setBpLogs]           = useState<BpLog[]>([])
  const [calorieLogs, setCalorieLogs] = useState<CalorieLog[]>([])
  const [loading, setLoading]         = useState(true)

  const fetchAll = useCallback(async () => {
    if (!user) return
    setLoading(true)

    const [w, b, c] = await Promise.all([
      supabase.from('weight_logs').select('*').eq('user_id', user.id).order('logged_date', { ascending: false }).limit(50),
      supabase.from('bp_logs').select('*').eq('user_id', user.id).order('logged_date', { ascending: false }).limit(50),
      supabase.from('calorie_logs').select('*').eq('user_id', user.id).order('log_date', { ascending: false }).limit(30),
    ])

    if (w.data) setWeightLogs(w.data as WeightLog[])
    if (b.data) setBpLogs(b.data as BpLog[])
    if (c.data) setCalorieLogs(c.data as CalorieLog[])
    setLoading(false)
  }, [user])

  useEffect(() => { fetchAll() }, [fetchAll])

  async function logWeight(weight_kg: number, notes?: string) {
    if (!user) return
    const today = new Date().toISOString().split('T')[0]
    const { error } = await supabase.from('weight_logs').upsert({
      user_id: user.id, logged_date: today, weight_kg,
      week_number: getWeekNumber(), notes: notes ?? null,
    }, { onConflict: 'user_id,logged_date' })
    if (!error) fetchAll()
    return error
  }

  async function logBp(systolic: number, diastolic: number, notes?: string) {
    if (!user) return
    const today = new Date().toISOString().split('T')[0]
    const { error } = await supabase.from('bp_logs').upsert({
      user_id: user.id, logged_date: today, systolic, diastolic,
      week_number: getWeekNumber(), notes: notes ?? null,
    }, { onConflict: 'user_id,logged_date' })
    if (!error) fetchAll()
    return error
  }

  async function logCalories(data: {
    log_date?: string
    breakfast_kcal: number
    lunch_kcal: number
    dinner_kcal: number
    snacks_kcal: number
    notes?: string
  }) {
    if (!user) return
    const log_date = data.log_date ?? new Date().toISOString().split('T')[0]
    const { error } = await supabase.from('calorie_logs').upsert({
      user_id: user.id, log_date,
      breakfast_kcal: data.breakfast_kcal, lunch_kcal: data.lunch_kcal,
      dinner_kcal: data.dinner_kcal, snacks_kcal: data.snacks_kcal,
      notes: data.notes ?? null,
    }, { onConflict: 'user_id,log_date' })
    if (!error) fetchAll()
    return error
  }

  function getWeekNumber() {
    const d = new Date()
    d.setHours(0,0,0,0)
    d.setDate(d.getDate() + 4 - (d.getDay() || 7))
    const yearStart = new Date(d.getFullYear(), 0, 1)
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7)
  }

  const latestWeight = weightLogs[0]?.weight_kg ?? null
  const latestBp = bpLogs[0] ? `${bpLogs[0].systolic}/${bpLogs[0].diastolic}` : null
  const avgCalories7d = calorieLogs.slice(0,7).length
    ? Math.round(calorieLogs.slice(0,7).reduce((s,l) => s + l.total_kcal, 0) / calorieLogs.slice(0,7).length)
    : null

  return {
    weightLogs, bpLogs, calorieLogs,
    latestWeight, latestBp, avgCalories7d,
    loading, refetch: fetchAll,
    logWeight, logBp, logCalories,
  }
}
