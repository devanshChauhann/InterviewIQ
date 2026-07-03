import AppRoutes from './routes/AppRoutes'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme } = useTheme()

  return (
    <div data-app-theme={theme}>
      <AppRoutes />
    </div>
  )
}

export default App
