import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Onboarding } from './pages/Onboarding'
import { Dashboard } from './pages/Dashboard'
import { SharedMealPlan } from './pages/SharedMealPlan'
import { HisMealPlan, HerMealPlan } from './pages/MealPlans'
import { ShoppingList } from './pages/ShoppingList'
import { Progress } from './pages/Progress'
import { DieticianGuidance } from './pages/DieticianGuidance'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout><Dashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/shared-plan" element={
            <ProtectedRoute>
              <Layout><SharedMealPlan /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/his-plan" element={
            <ProtectedRoute>
              <Layout><HisMealPlan /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/her-plan" element={
            <ProtectedRoute>
              <Layout><HerMealPlan /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/shopping" element={
            <ProtectedRoute>
              <Layout><ShoppingList /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/progress" element={
            <ProtectedRoute>
              <Layout><Progress /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/guidance" element={
            <ProtectedRoute>
              <Layout><DieticianGuidance /></Layout>
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
