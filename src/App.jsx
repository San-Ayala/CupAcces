
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Efecto from './Efecto'
import Hook from './Hook'
import TablaRoles from './TablaRoles'
import ActualizarRoles from './ActualizarRoles'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TablaRoles />} />
        <Route path="/efecto" element={<Efecto />} />
        <Route path="/hook" element={<Hook />} />
        <Route path="/rol" element={<TablaRoles />} />
        <Route path="/actualizarol/:id" element={<ActualizarRoles />} />
        <Route path="/actualizarol/:id" element={<ActualizarRoles />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
