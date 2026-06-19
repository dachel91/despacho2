import {
  mockFacturas,
  mockFacturaDetalle,
  mockReporteOperativo,
  mockReporteCancelaciones,
  mockEstados
} from './mockData.js'

const API_BASE = '/api'
const DEMO_MODE = true // Cambiar a false para conectar con backend real

// Helper para simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Helper para filtrar facturas
function filterFacturas(facturas, estado, buscar) {
  let result = [...facturas]

  if (estado && estado !== 'Todos') {
    result = result.filter(f => f.estado === estado)
  }

  if (buscar) {
    const search = buscar.toLowerCase()
    result = result.filter(f =>
      f.numero.toLowerCase().includes(search) ||
      f.orden_numero.toLowerCase().includes(search) ||
      f.cliente_nombre.toLowerCase().includes(search)
    )
  }

  return result
}

export async function fetchFacturas(estado, buscar) {
  if (DEMO_MODE) {
    await delay(300)
    return filterFacturas(mockFacturas, estado, buscar)
  }

  const params = new URLSearchParams()
  if (estado && estado !== 'Todos') params.append('estado', estado)
  if (buscar) params.append('buscar', buscar)

  const response = await fetch(`${API_BASE}/facturas?${params}`)
  if (!response.ok) throw new Error('Error al obtener facturas')
  return response.json()
}

export async function fetchFacturaById(id) {
  if (DEMO_MODE) {
    await delay(200)
    const factura = mockFacturas.find(f => f.id === parseInt(id))
    if (!factura) throw new Error('Factura no encontrada')

    // Retornar detalle completo
    return {
      ...mockFacturaDetalle,
      id: factura.id,
      numero: factura.numero,
      orden_numero: factura.orden_numero,
      estado: factura.estado,
      cliente_nombre: factura.cliente_nombre,
      comercial_nombre: factura.comercial_nombre
    }
  }

  const response = await fetch(`${API_BASE}/facturas/${id}`)
  if (!response.ok) throw new Error('Error al obtener factura')
  return response.json()
}

export async function updateFacturaEstado(id, estado) {
  if (DEMO_MODE) {
    await delay(200)
    console.log(`[DEMO] Actualizando factura ${id} a estado: ${estado}`)
    return { success: true, message: 'Estado actualizado correctamente' }
  }

  const response = await fetch(`${API_BASE}/facturas/${id}/estado`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado })
  })
  if (!response.ok) throw new Error('Error al actualizar estado')
  return response.json()
}

export async function completarDespacho(id, observaciones) {
  if (DEMO_MODE) {
    await delay(500)
    console.log(`[DEMO] Completando despacho de factura ${id}`, observaciones)
    return { success: true, message: 'Despacho completado correctamente' }
  }

  const response = await fetch(`${API_BASE}/facturas/${id}/despachar`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ observaciones })
  })
  if (!response.ok) throw new Error('Error al completar despacho')
  return response.json()
}

export async function fetchReporteOperativo(fecha) {
  if (DEMO_MODE) {
    await delay(300)
    console.log(`[DEMO] Obteniendo reporte operativo para fecha: ${fecha}`)
    return mockReporteOperativo
  }

  const response = await fetch(`${API_BASE}/reportes/operativo?fecha=${fecha}`)
  if (!response.ok) throw new Error('Error al obtener reporte operativo')
  return response.json()
}

export async function fetchReporteCancelaciones(fecha) {
  if (DEMO_MODE) {
    await delay(300)
    console.log(`[DEMO] Obteniendo reporte cancelaciones para fecha: ${fecha}`)
    return mockReporteCancelaciones
  }

  const response = await fetch(`${API_BASE}/reportes/cancelaciones?fecha=${fecha}`)
  if (!response.ok) throw new Error('Error al obtener reporte cancelaciones')
  return response.json()
}

export async function createIncidencia(data) {
  if (DEMO_MODE) {
    await delay(500)
    console.log('[DEMO] Creando incidencia:', data)
    return { success: true, id: Math.floor(Math.random() * 1000), message: 'Incidencia registrada correctamente' }
  }

  const response = await fetch(`${API_BASE}/incidencias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!response.ok) throw new Error('Error al crear incidencia')
  return response.json()
}

export async function fetchEstados() {
  if (DEMO_MODE) {
    await delay(100)
    return mockEstados
  }

  const response = await fetch(`${API_BASE}/estados`)
  if (!response.ok) throw new Error('Error al obtener estados')
  return response.json()
}
