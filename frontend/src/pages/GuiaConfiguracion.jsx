function GuiaConfiguracion() {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-6 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <iconify-icon icon="lucide:settings" class="text-3xl"></iconify-icon>
            <div>
              <h1 className="text-2xl font-heading font-bold">Guía de Configuración Técnica</h1>
              <p className="text-primary-foreground/80 text-sm">Instalación del sistema de despacho en entorno local</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm bg-white/10 px-4 py-2 rounded-full">
            <span className="flex items-center gap-2"><iconify-icon icon="lucide:check-circle" class="text-tertiary"></iconify-icon> SQL Server Local</span>
            <span className="flex items-center gap-2"><iconify-icon icon="lucide:check-circle" class="text-tertiary"></iconify-icon> Node.js v18+</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full p-6 space-y-8">

        {/* Step 1: Requisitos */}
        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30 flex items-center gap-3">
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">1</span>
            <h2 className="text-lg font-heading font-semibold">Requisitos del Sistema</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-blue-50 text-primary rounded-lg">
                <iconify-icon icon="lucide:monitor" class="text-2xl"></iconify-icon>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Node.js Instalado</h3>
                <p className="text-sm text-muted-foreground">Descarga e instala la versión LTS desde <a href="https://nodejs.org" className="text-primary underline">nodejs.org</a>.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-green-50 text-tertiary rounded-lg">
                <iconify-icon icon="lucide:database" class="text-2xl"></iconify-icon>
              </div>
              <div>
                <h3 className="font-semibold mb-1">SQL Server Local</h3>
                <p className="text-sm text-muted-foreground">Asegúrate de que el servicio esté activo y tengas habilitada la autenticación SQL.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: Estructura y Dependencias */}
        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30 flex items-center gap-3">
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">2</span>
            <h2 className="text-lg font-heading font-semibold">Preparación del Proyecto</h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm">Abre una terminal en la carpeta del proyecto:</p>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <p className="text-emerald-400"># Backend - Instalar dependencias</p>
              <p>cd backend && npm install</p>
              <p className="mt-2 text-emerald-400"># Frontend - Instalar dependencias</p>
              <p>cd ../frontend && npm install</p>
            </div>
          </div>
        </section>

        {/* Step 3: Configuración .env */}
        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30 flex items-center gap-3">
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">3</span>
            <h2 className="text-lg font-heading font-semibold">Configuración de Variables (.env)</h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm">Copia el archivo <code className="bg-muted px-1 rounded">.env.example</code> a <code className="bg-muted px-1 rounded">.env</code> en la carpeta backend y configura tus credenciales:</p>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm border-l-4 border-accent">
              <p><span className="text-blue-400">DB_USER</span>=tu_usuario_sql</p>
              <p><span className="text-blue-400">DB_PASSWORD</span>=tu_contraseña_segura</p>
              <p><span className="text-blue-400">DB_SERVER</span>=localhost</p>
              <p><span className="text-blue-400">DB_NAME</span>=DespachoDB</p>
              <p><span className="text-blue-400">PORT</span>=3001</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-accent bg-accent/10 p-3 rounded-lg">
              <iconify-icon icon="lucide:circle-alert"></iconify-icon>
              <span>Asegúrate de que el puerto de SQL Server (1433 por defecto) esté abierto en el firewall.</span>
            </div>
          </div>
        </section>

        {/* Step 4: Base de Datos */}
        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30 flex items-center gap-3">
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">4</span>
            <h2 className="text-lg font-heading font-semibold">Inicializar Base de Datos</h2>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm">Ejecuta el script SQL en SQL Server Management Studio o desde la línea de comandos:</p>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm">
              <p className="text-emerald-400"># Desde SQL Server Management Studio</p>
              <p>Abrir: backend/db/init-db.sql</p>
              <p className="mt-2 text-emerald-400"># O desde línea de comandos (sqlcmd)</p>
              <p>sqlcmd -S localhost -U sa -P contraseña -i backend/db/init-db.sql</p>
            </div>
          </div>
        </section>

        {/* Step 5: Ejecución */}
        <section className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="p-6 border-b border-border bg-muted/30 flex items-center gap-3">
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">5</span>
            <h2 className="text-lg font-heading font-semibold">Puesta en Marcha</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <iconify-icon icon="lucide:play-circle" class="text-primary"></iconify-icon> Iniciar Backend
              </h3>
              <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm">
                <p className="text-emerald-400"># Terminal 1 - Backend</p>
                <p>cd backend && npm start</p>
              </div>
              <p className="text-sm text-muted-foreground italic">El servidor backend estará en http://localhost:3001</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <iconify-icon icon="lucide:globe" class="text-primary"></iconify-icon> Iniciar Frontend
              </h3>
              <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm">
                <p className="text-emerald-400"># Terminal 2 - Frontend</p>
                <p>cd frontend && npm run dev</p>
              </div>
              <p className="text-sm text-muted-foreground italic">El frontend estará en http://localhost:3000</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Info */}
      <footer className="p-8 bg-muted/20 border-t border-border mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="font-bold text-primary">Soporte Técnico</p>
            <p className="text-xs text-muted-foreground">Si encuentras errores de conexión, verifica el protocolo TCP/IP en SQL Server Configuration Manager.</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors"
            >
              <iconify-icon icon="lucide:arrow-left"></iconify-icon> Volver al Sistema
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default GuiaConfiguracion
