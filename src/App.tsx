import { AuthContextProvider } from "./context/AuthContext"
import MyRoutes from "./routers/MyRoutes"

function App() {
  return (
    <AuthContextProvider>
      <MyRoutes />
    </AuthContextProvider>
  )
}

export default App
