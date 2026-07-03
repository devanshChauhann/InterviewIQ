import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import PageLoader from '../components/common/PageLoader'
import ErrorPage from '../pages/ErrorPage'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ProtectedRoute from './ProtectedRoute'

const Dashboard = lazy(() => import('../pages/Dashboard'))
const InterviewSetup = lazy(() => import('../pages/InterviewSetup'))
const MockInterview = lazy(() => import('../pages/MockInterview'))
const Feedback = lazy(() => import('../pages/Feedback'))
const InterviewHistory = lazy(() => import('../pages/InterviewHistory'))
const Profile = lazy(() => import('../pages/Profile'))

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<InterviewHistory />} />
          <Route path="/interview-setup" element={<InterviewSetup />} />
          <Route path="/mock-interview" element={<MockInterview />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
