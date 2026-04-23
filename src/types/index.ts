export type Role = 'his' | 'hers'

export interface Profile {
  id: string
  email: string
  display_name: string | null
  role: Role | null
  start_weight: number | null
  goal_weight: number | null
  current_phase: number
  plan_start: string | null
  created_at: string
  updated_at: string
}

export interface WeightLog {
  id: string
  user_id: string
  logged_date: string
  weight_kg: number
  week_number: number | null
  notes: string | null
  created_at: string
}

export interface BpLog {
  id: string
  user_id: string
  logged_date: string
  systolic: number
  diastolic: number
  week_number: number | null
  notes: string | null
  created_at: string
}

export interface CalorieLog {
  id: string
  user_id: string
  log_date: string
  breakfast_kcal: number
  lunch_kcal: number
  dinner_kcal: number
  snacks_kcal: number
  total_kcal: number
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Meal {
  type: 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner'
  name: string
  description: string
  hisServe: string
  herServe: string
  hisKcal: number
  herKcal: number
  protein: number
  carbs: number
  fat: number
  notes: string
  isOptional?: boolean
  isMeatFree?: boolean
}

export interface DayPlan {
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'
  meals: Meal[]
}

export interface ShoppingItem {
  id: string
  category: string
  name: string
  combinedQty: string
  hisQty: string
  herQty: string
  unit: string
  notes: string
}

export interface PhaseInfo {
  phase: number
  label: string
  startWeight: number
  targetWeight: number
  hisKcal: number
  herKcal: number
  hisDeficit: number
  herDeficit: number
  rate: string
  duration: string
}
