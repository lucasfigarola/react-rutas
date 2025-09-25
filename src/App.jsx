import { Navigate, Route, Routes } from "react-router-dom"
import Inicio from "./pages/Inicio"
import Usuario from "./pages/Usuario"
import Contacto from "./pages/Contacto"
import NavigationBar from "./components/NavigationBar"

function App() {
  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/usuario/:id?" element={<Usuario />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App
