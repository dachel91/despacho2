import { useState, useEffect } from 'react'
import BottomNav from '../components/BottomNav'
import { fetchReporteOperativo } from '../services/api'

function ReporteOperativo() {
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0])
  const [reporte, setReporte] = useState({ resumen: { listas: 0, despachadas: 0 }, listas: [], despachadas: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tabActivo, setTabActivo] = useState('listas')

  useEffect(() => {
    loadReporte()
  }, [fecha])

  async function loadReporte() {
    try {
      setLoading(true)
      const data = await fetchReporteOperativo(fecha)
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
      <header className="bg-primary text-primary-foreground p-4 shadow-md sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <iconify-icon icon="lucide:arrow-left" class="text-2xl"></iconify-icon>
          </button>
          <h1 className="text-xl font-heading font-bold tracking-tight">Reporte Operativo</h1>
        </div>
      </header>

      {/* Filter & Stats Section */}
      <div className="bg-card border-b border-border p-4 space-y-4">
        {/* Date Selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Seleccionar Fecha</label>
          <div className="relative">
            <iconify-icon icon="lucide:calendar" class="absolute left-3 top-1/2 -translate-y-1/2 text-primary text-lg"></iconify-icon>
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="w-full bg-secondary/50 border-none rounded-xl pl-10 pr-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-3">
            <p className="text-[10px] font-bold text-accent uppercase tracking-wider">Listas</p>
            <p className="text-2xl font-heading font-bold text-accent">{reporte.resumen.listas}</p>
          </div>
          <div className="bg-tertiary/10 border border-tertiary/20 rounded-xl p-3">
            <p className="text-[10px] font-bold text-tertiary uppercase tracking-wider">Despachadas</p>
            <p className="text-2xl font-heading font-bold text-tertiary">{reporte.resumen.despachadas}</p>
          </div>
        </div>

        {/* Status Toggle */}
        <div className="flex bg-secondary p-1 rounded-xl">
          <button
            onClick={() => setTabActivo('listas')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              tabActivo === 'listas'
                ? 'bg-white shadow-sm text-primary'
                : 'text-muted-foreground hover:text-primary'
            }`}
          >
            Listas ({reporte.listas.length})
          </button>
          <button
            onClick={() => setTabActivo('despachadas')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              tabActivo === 'despachadas'
                ? 'bg-white shadow-sm text-primary'
                : 'text-muted-foreground hover:text-primary'
            }`}
          >
            Entregadas ({reporte.despachadas.length})
          </button>
        </div>
      </div>

      {/* Report List */}
      <main className="flex-1 p-4 pb-24 space-y-3 overflow-y-auto max-h-[800px]">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-center">
            <p className="text-destructive text-sm">{error}</p>
          </div>
        ) : (
          (tabActivo === 'listas' ? reporte.listas : reporte.despachadas).map((item, index) => (
            <div key={item.id || index} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
              <div className="bg-accent/5 px-4 py-2 border-b border-border flex justify-between items-center">
                <span className="text-xs font-bold text-accent tracking-wide">
                  {tabActivo === 'listas' ? 'LISTO PARA DESPACHO' : 'DESPACHADA'}
                </span>
                <span className="text-[10px] text-muted-foreground font-medium">
                  {formatearHora(tabActivo === 'listas' ? item.created_at : item.fecha_despacho)}
                </span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Factura</p>
                    <p className="text-sm font-bold text-primary">#{item.numero}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Orden</p>
                    <p className="text-sm font-semibold">{item.orden_numero}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <iconify-icon icon="lucide:user" class="text-muted-foreground"></iconify-icon>
                    <span className="text-xs text-foreground font-medium">{item.cliente_nombre}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <iconify-icon icon="lucide:tag" class="text-muted-foreground"></iconify-icon>
                    <span className="text-xs text-muted-foreground">
                      Comercial: <span className="text-foreground font-medium">{item.comercial_nombre || '-'}</span>
                    </span>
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

export default ReporteOperativo
