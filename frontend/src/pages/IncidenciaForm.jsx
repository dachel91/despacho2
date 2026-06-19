import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchFacturaById, createIncidencia } from '../services/api'

function IncidenciaForm() {
  const { facturaId } = useParams()
  const navigate = useNavigate()
  const [factura, setFactura] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const [productosAjustados, setProductosAjustados] = useState([])
  const [justificacion, setJustificacion] = useState('')
  const [fechaIncidencia, setFechaIncidencia] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    loadFactura()
  }, [facturaId])

  async function loadFactura() {
    try {
      setLoading(true)
      const data = await fetchFacturaById(facturaId)
      setFactura(data)
      // Inicializar productos con sus valores originales
      setProductosAjustados(data.detalles.map(d => ({
        id: d.id,
        producto_id: d.producto_id,
        sku: d.sku,
        nombre: d.producto_nombre,
        cantidad_original: d.cantidad_original,
        cantidad_a_despachar: d.cantidad_original,
        motivo: 'Ninguno',
        modificado: false
      })))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleProductoChange(index, field, value) {
    const updated = [...productosAjustados]
    updated[index][field] = value
    updated[index].modificado = updated[index].cantidad_a_despachar !== updated[index].cantidad_original
    setProductosAjustados(updated)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    // Crear incidencias para cada producto modificado
    const productosModificados = productosAjustados.filter(p => p.modificado && p.cantidad_a_despachar < p.cantidad_original)

    if (productosModificados.length === 0 && !justificacion.trim()) {
      setError('Debes ajustar al menos un producto o agregar una justificación')
      return
    }

    try {
      setSubmitting(true)

      // Si hay productos modificados, crear incidencia para cada uno
      for (const prod of productosModificados) {
        await createIncidencia({
          factura_id: parseInt(facturaId),
          producto_id: prod.producto_id,
          cantidad_original: prod.cantidad_original,
          cantidad_a_despachar: prod.cantidad_a_despachar,
          motivo: prod.motivo,
          justificacion: justificacion,
          fecha_incidencia: fechaIncidencia
        })
      }

      // Si solo hay justificación general
      if (productosModificados.length === 0 && justificacion.trim()) {
        await createIncidencia({
          factura_id: parseInt(facturaId),
          justificacion: justificacion,
          fecha_incidencia: fechaIncidencia
        })
      }

      navigate(`/factura/${facturaId}`, { state: { message: 'Incidencia registrada' } })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-destructive"></div>
      </div>
    )
  }

  if (error && !factura) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 text-center">
          <iconify-icon icon="lucide:alert-circle" class="text-destructive text-4xl mb-3"></iconify-icon>
          <p className="text-destructive mb-3">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            Volver
          </button>
        </div>
      </div>
    )
  }

  const motivosDisponibles = ['Ninguno', 'Falta de Stock', 'Dañado', 'Error Picking', 'Producto no disponible']

  return (
    <>
      {/* Top Bar */}
      <header className="bg-destructive text-white p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <iconify-icon icon="lucide:arrow-left" class="text-xl"></iconify-icon>
          </button>
          <div>
            <h1 className="text-lg font-heading font-bold">Reportar Incidencia</h1>
            <p className="text-[10px] opacity-80 uppercase tracking-widest font-semibold">Orden: {factura?.orden_numero}</p>
          </div>
        </div>
        <iconify-icon icon="lucide:shield-alert" class="text-2xl opacity-50"></iconify-icon>
      </header>

      <main className="flex-1 overflow-y-auto max-h-[800px] pb-32">
        {/* Context Banner */}
        <div className="bg-destructive/5 border-b border-destructive/10 p-4">
          <div className="flex items-start gap-3">
            <iconify-icon icon="lucide:info" class="text-destructive mt-0.5"></iconify-icon>
            <p className="text-xs text-destructive font-medium leading-relaxed">
              Usa este formulario solo si no puedes completar el despacho original. Los cambios quedarán registrados como una incidencia.
            </p>
          </div>
        </div>

        <section className="p-4 space-y-4">
          {/* Products Adjustment */}
          <div className="space-y-3">
            <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-1">Ajuste de Cantidades Pendientes</h2>

            {productosAjustados.map((producto, index) => (
              <div
                key={producto.id}
                className={`bg-card border rounded-xl p-4 shadow-sm space-y-4 ${
                  producto.modificado ? 'border-destructive/30 ring-1 ring-destructive/10' : 'border-border'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold">{producto.nombre}</p>
                    <p className="text-[10px] text-muted-foreground">SKU: {producto.sku}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Original</span>
                    <p className="text-sm font-black">{producto.cantidad_original}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`text-[10px] font-bold uppercase mb-1 block ${producto.modificado ? 'text-destructive' : 'text-muted-foreground'}`}>
                      A Despachar
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={producto.cantidad_original}
                      value={producto.cantidad_a_despachar}
                      onChange={(e) => handleProductoChange(index, 'cantidad_a_despachar', parseInt(e.target.value) || 0)}
                      className={`w-full bg-muted border rounded-lg p-2.5 text-sm font-bold focus:ring-destructive ${
                        producto.modificado ? 'border-destructive text-destructive bg-white' : 'border-border'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`text-[10px] font-bold uppercase mb-1 block ${producto.modificado ? 'text-destructive' : 'text-muted-foreground'}`}>
                      Motivo
                    </label>
                    <select
                      value={producto.motivo}
                      onChange={(e) => handleProductoChange(index, 'motivo', e.target.value)}
                      className={`w-full bg-muted border rounded-lg p-2.5 text-xs font-medium focus:ring-destructive ${
                        producto.modificado ? 'border-destructive text-destructive bg-white' : 'border-border text-muted-foreground'
                      }`}
                    >
                      {motivosDisponibles.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* General Details */}
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-4">
            <h2 className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Detalles Generales</h2>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1.5 block">Justificación de la Incidencia</label>
                <textarea
                  value={justificacion}
                  onChange={(e) => setJustificacion(e.target.value)}
                  placeholder="Explica detalladamente por qué no se puede completar el despacho..."
                  className="w-full bg-muted border-border rounded-xl p-3 text-sm min-h-[100px] focus:ring-destructive focus:border-destructive"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-muted-foreground uppercase mb-1.5 block">Fecha del Reporte</label>
                <div className="relative">
                  <input
                    type="date"
                    value={fechaIncidencia}
                    onChange={(e) => setFechaIncidencia(e.target.value)}
                    className="w-full bg-muted border-border rounded-xl p-3 text-sm font-medium appearance-none"
                  />
                  <iconify-icon icon="lucide:calendar" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"></iconify-icon>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 text-center">
              <p className="text-destructive text-sm">{error}</p>
            </div>
          )}
        </section>
      </main>

      {/* Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-shadow-2xl">
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className={`w-full bg-destructive text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform ${
            submitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {submitting ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Guardando...</span>
            </>
          ) : (
            <>
              <iconify-icon icon="lucide:save" class="text-xl"></iconify-icon>
              Guardar Reporte de Incidencia
            </>
          )}
        </button>
      </footer>
    </>
  )
}

export default IncidenciaForm
