import { useState, useEffect } from 'react'
import BottomNav from '../components/BottomNav'
import { fetchReporteCancelaciones } from '../services/api'

function ReporteCancelaciones() {
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0])
  const [reporte, setReporte] = useState({ total: 0, cancelaciones: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadReporte()
  }, [fecha])

  async function loadReporte() {
    try {
      setLoading(true)
      const data = await fetchReporteCancelaciones(fecha)
      setReporte(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function formatearHora(fecha) {
    if (!fecha) return '-'
    return new Date(fecha).toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <>
      {/* Header */}
      <header className="bg-destructive text-primary-foreground p-4 shadow-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <iconify-icon icon="lucide:arrow-left" class="text-2xl"></iconify-icon>
          </button>
          <h1 className="text-xl font-heading font-bold tracking-tight">Reporte Cancelaciones</h1>
        </div>
      </header>

      {/* Filter & Summary Section */}
      <div className="bg-card border-b border-border p-4 space-y-4">
        {/* Date Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Consultar Fecha</label>
          <div className="relative">
            <iconify-icon icon="lucide:calendar" class="absolute left-3 top-1/2 -translate-y-1/2 text-destructive text-lg"></iconify-icon>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full bg-secondary/50 border-none rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-destructive transition-all"
            />
          </div>
        </div>

        {/* Summary Stats */}
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-destructive uppercase tracking-wider">Total Canceladas</p>
            <p className="text-3xl font-heading font-bold text-destructive">{String(reporte.total).padStart(2, '0')}</p>
          </div>
          <div className="h-12 w-12 rounded-full bg-destructive/20 flex items-center justify-center">
            <iconify-icon icon="lucide:circle-x" class="text-destructive text-2xl"></iconify-icon>
          </div>
        </div>
      </div>

      {/* Cancellation List */}
      <main className="flex-1 p-4 pb-24 space-y-4 overflow-y-auto max-h-[800px]">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-destructive"></div>
          </div>
        ) : error ? (
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-center">
            <p className="text-destructive text-sm">{error}</p>
          </div>
        ) : reporte.cancelaciones.length === 0 ? (
          <div className="text-center py-12">
            <iconify-icon icon="lucide:check-circle" class="text-tertiary text-4xl mb-3"></iconify-icon>
            <p className="text-muted-foreground text-sm">No hay cancelaciones para esta fecha</p>
          </div>
        ) : (
          reporte.cancelaciones.map((item) => (
            <div key={item.id} className="bg-card border border-destructive/20 rounded-xl overflow-hidden shadow-sm">
              <div className="bg-destructive/5 px-4 py-2 border-b border-destructive/10 flex justify-between items-center">
                <span className="text-xs font-bold text-destructive tracking-wide uppercase">Factura Anulada</span>
                <span className="text-[10px] text-muted-foreground font-medium">{formatearHora(item.fecha_cancelacion)}</span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Factura</p>
                    <p className="text-sm font-bold text-primary">#{item.numero}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Orden</p>
                    <p className="text-sm font-semibold">{item.orden_numero}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <iconify-icon icon="lucide:user" class="text-muted-foreground"></iconify-icon>
                    <span className="text-xs text-foreground font-medium">{item.cliente_nombre}</span>
                  </div>

                  <div className="bg-secondary/50 rounded-lg p-3 border-l-4 border-destructive">
                    <p className="text-[10px] uppercase font-bold text-destructive tracking-wider mb-1">Motivo de Cancelación</p>
                    <p className="text-xs text-foreground leading-relaxed italic">"{item.motivo}"</p>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      <BottomNav />
    </>
  )
}

export default ReporteCancelaciones
