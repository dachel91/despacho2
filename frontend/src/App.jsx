import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DespachoCentral from './pages/DespachoCentral'
import FacturaDetalle from './pages/FacturaDetalle'
import ReporteOperativo from './pages/ReporteOperativo'
import ReporteCancelaciones from './pages/ReporteCancelaciones'
import IncidenciaForm from './pages/IncidenciaForm'
import GuiaConfiguracion from './pages/GuiaConfiguracion'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DespachoCentral />} />
          <Route path="factura/:id" element={<FacturaDetalle />} />
          <Route path="reportes/operativo" element={<ReporteOperativo />} />
          <Route path="reportes/cancelaciones" element={<ReporteCancelaciones />} />
          <Route path="incidencia/:facturaId" element={<IncidenciaForm />} />
          <Route path="configuracion" element={<GuiaConfiguracion />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
