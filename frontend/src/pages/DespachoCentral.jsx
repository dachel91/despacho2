import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'
import { fetchFacturas } from '../services/api'

const estadosDisponibles = [
  { nombre: 'Todos', color: 'bg-primary' },
  { nombre: 'En Almacen', color: 'bg-muted' },
  { nombre: 'Cobrado', color: 'bg-primary/10 text-primary' },
  { nombre: 'Pagado', color: 'bg-tertiary/10 text-tertiary' },
  { nombre: 'Listo', color: 'bg-accent/10 text-accent' },
  { nombre: 'Revisada', color: 'bg-secondary' },
  { nombre: 'Entregada', color: 'bg-tertiary text-white' },
  { nombre: 'Cancelada', color: 'bg-destructive/10 text-destructive' }
]

function DespachoCentral() {
  const navigate = useNavigate()
  const [facturas, setFacturas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [estadoActivo, setEstadoActivo] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  const [conexion, setConexion] = useState(true)

  useEffect(() => {
    loadFacturas()
  }, [estadoActivo])

  async function loadFacturas() {
    try {
      setLoading(true)
      const data = await fetchFacturas(estadoActivo, busqueda)
      setFacturas(data)
      setConexion(true)
    } catch (err) {
      setError(err.message)
      setConexion(false)
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(e) {
    e.preventDefault()
    loadFacturas()
  }

  function getEstadoStyle(estado) {
    const found = estadosDisponibles.find(e => e.nombre === estado)
    return found ? found.color : 'bg-muted'
  }

  function formatearFecha(fecha) {
    if (!fecha) return '-'
    return new Date(fecha).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <>
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 shadow-md sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <iconify-icon icon="lucide:layers" class="text-2xl"></iconify-icon>
              <h1 className="text-xl font-heading font-bold tracking-tight">Despacho Central</h1>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-2 h-2 rounded-full animate-pulse ${conexion ? 'bg-tertiary' : 'bg-destructive'}`}></span>
              <span className="text-[10px] font-medium opacity-80 uppercase tracking-wider">
                SQL Server Local: {conexion ? 'Conectado' : 'Desconectado'}
              </span>
            </div>
          </div>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors relative">
            <iconify-icon icon="lucide:bell" class="text-xl"></iconify-icon>
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full border-2 border-primary"></span>
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative">
          <iconify-icon icon="lucide:search" class="absolute left-3 top-1/2 -translate-y-1/2 text-primary/50 text-lg"></iconify-icon>
          <input
            type="text"
            placeholder="Buscar factura, orden o cliente..."
            className="w-full bg-white text-foreground pl-10 pr-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-accent transition-all text-sm shadow-inner"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </form>
      </header>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto p-4 scrollbar-hide">
        {estadosDisponibles.map((estado) => (
          <button
            key={estado.nombre}
            onClick={() => setEstadoActivo(estado.nombre)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
              estadoActivo === estado.nombre
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-white text-muted-foreground border border-border hover:bg-secondary'
            }`}
          >
            {estado.nombre}
          </button>
        ))}
      </div>

      {/* Invoice List */}
      <main className="flex-1 px-4 pb-24 space-y-3 overflow-y-auto max-h-[800px]">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-center">
            <iconify-icon icon="lucide:alert-circle" class="text-destructive text-2xl mb-2"></iconify-icon>
            <p className="text-destructive text-sm">{error}</p>
            <button
              onClick={loadFacturas}
              className="mt-3 text-xs text-primary font-semibold underline"
            >
              Reintentar
            </button>
          </div>
        ) : facturas.length === 0 ? (
          <div className="text-center py-12">
            <iconify-icon icon="lucide:inbox" class="text-muted-foreground text-4xl mb-3"></iconify-icon>
            <p className="text-muted-foreground text-sm">No se encontraron facturas</p>
          </div>
        ) : (
          facturas.map((factura) => (
            <div
              key={factura.id}
              onClick={() => navigate(`/factura/${factura.id}`)}
              className="bg-card border border-border rounded-xl p-4 shadow-sm active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Factura</span>
                  <p className="text-sm font-bold text-primary">#{factura.numero}</p>
                </div>
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${getEstadoStyle(factura.estado)}`}>
                  {factura.estado}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-xs mb-3">
                <div>
                  <p className="text-muted-foreground">Orden</p>
                  <p className="font-semibold">{factura.orden_numero}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Cliente</p>
                  <p className="font-semibold truncate">{factura.cliente_nombre}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Comercial</p>
                  <p className="font-semibold">{factura.comercial_nombre || '-'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Fecha Compra</p>
                  <p className="font-semibold">{formatearFecha(factura.fecha_compra)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-dashed border-border">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <iconify-icon icon="lucide:package" class="text-sm"></iconify-icon>
                  <span className="text-[11px]">{factura.cantidad_articulos} Artículos</span>
                </div>
                <iconify-icon icon="lucide:arrow-right" class="text-primary"></iconify-icon>
              </div>
            </div>
          ))
        )}
      </main>

      <BottomNav />
    </>
  )
}

export default DespachoCentral
