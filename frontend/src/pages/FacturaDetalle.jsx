import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchFacturaById, completarDespacho } from '../services/api'

function FacturaDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [factura, setFactura] = useState(null)
  const [loading, setLoading] = useState(true)
  const [procesando, setProcesando] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadFactura()
  }, [id])

  async function loadFactura() {
    try {
      setLoading(true)
      const data = await fetchFacturaById(id)
      setFactura(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDespachar() {
    if (!confirm('¿Confirmar despacho total de esta factura?')) return

    try {
      setProcesando(true)
      await completarDespacho(id)
      navigate('/', { state: { message: 'Despacho completado' } })
    } catch (err) {
      setError(err.message)
    } finally {
      setProcesando(false)
    }
  }

  function formatearFecha(fecha) {
    if (!fecha) return '-'
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const estadoStyle = factura?.estado === 'En Almacen'
    ? 'bg-muted text-muted-foreground'
    : factura?.estado === 'Cobrado'
    ? 'bg-primary/10 text-primary'
    : factura?.estado === 'Pagado'
    ? 'bg-tertiary/10 text-tertiary'
    : factura?.estado === 'Listo'
    ? 'bg-accent/10 text-accent'
    : 'bg-muted'

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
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

  return (
    <>
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <iconify-icon icon="lucide:arrow-left" class="text-xl"></iconify-icon>
          </button>
          <div>
            <h1 className="text-lg font-heading font-bold">Factura #{factura?.numero}</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-pulse"></span>
              <p className="text-[10px] opacity-80 uppercase tracking-widest font-semibold text-white">SQL Local • Activo</p>
            </div>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${estadoStyle}`}>
          {factura?.estado}
        </span>
      </header>

      <main className="flex-1 overflow-y-auto max-h-[800px] pb-24">
        <section className="p-4 space-y-4">
          {/* Order Context */}
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground text-[10px] uppercase font-semibold">Cliente</p>
                <p className="font-bold">{factura?.cliente_nombre}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-[10px] uppercase font-semibold">Nº Orden</p>
                <p className="font-bold text-primary">{factura?.orden_numero}</p>
              </div>
              <div className="col-span-2 pt-2 border-t border-border/50">
                <p className="text-muted-foreground text-[10px] uppercase font-semibold">Fecha de Recogida</p>
                <p className="font-medium">{formatearFecha(factura?.fecha_recogida)}</p>
              </div>
            </div>
          </div>

          {/* Product List */}
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="bg-secondary p-3 border-b border-border flex justify-between items-center">
              <h2 className="text-xs font-bold text-primary uppercase tracking-wider">Productos a Despachar</h2>
              <span className="text-[10px] font-bold bg-white px-2 py-1 rounded border border-border">
                {factura?.detalles?.length || 0} Items
              </span>
            </div>

            <div className="divide-y divide-border">
              {factura?.detalles?.map((item) => (
                <div key={item.id} className="p-4 flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-bold">{item.producto_nombre}</p>
                    <p className="text-[10px] text-muted-foreground">
                      SKU: {item.sku} | {item.ubicacion}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Cant.</span>
                    <p className="text-lg font-black text-primary">{item.cantidad_original}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Incidence Button */}
          <button
            onClick={() => navigate(`/incidencia/${id}`)}
            className="w-full flex items-center justify-between p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive hover:bg-destructive/20 transition-colors"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                <iconify-icon icon="lucide:circle-alert" class="text-xl"></iconify-icon>
              </div>
              <div>
                <p className="text-sm font-bold">¿Falta algo o hay daños?</p>
                <p className="text-[10px] opacity-80">Reportar una incidencia con esta orden</p>
              </div>
            </div>
            <iconify-icon icon="lucide:arrow-right"></iconify-icon>
          </button>
        </section>
      </main>

      {/* Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-border shadow-2xl">
        <button
          onClick={handleDespachar}
          disabled={procesando || factura?.estado === 'Entregada'}
          className={`w-full bg-tertiary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform ${
            procesando ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {procesando ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Procesando...</span>
            </>
          ) : (
            <>
              <iconify-icon icon="lucide:check-circle" class="text-xl"></iconify-icon>
              Completar Despacho Total
            </>
          )}
        </button>
      </footer>
    </>
  )
}

export default FacturaDetalle
