"use client";

import {
  Activity, BarChart3, Bell, BriefcaseBusiness, Building2, CalendarDays,
  Check, ChevronDown, ChevronRight, CircleHelp, ClipboardCheck, Clock3,
  Download, Eye, EyeOff, FileBarChart, FileText, FolderOpen, HardHat,
  KeyRound, LayoutDashboard, LogOut, Menu, MoreHorizontal, Pencil, Plus,
  Search, Settings, ShieldCheck, Trash2, Upload, UserPlus, UserRound, Users, X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { documents, projects, reports, workers } from "@/lib/data";

type View = "dashboard" | "projects" | "workers" | "attendance" | "progress" | "documents" | "reports" | "users" | "settings";
type Profile = { id: number; name: string; email: string; password: string; role: string; status: "Activo" | "Inactivo" };

const ADMIN_EMAIL = "videlahumanskills@gmail.com";
const ADMIN_PASSWORD = "123456";
const defaultProfiles: Profile[] = [
  { id: 1, name: "Administrador Videla", email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "Administrador", status: "Activo" },
];

const nav = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["projects", "Gestión de obras", Building2],
  ["workers", "Trabajadores", Users],
  ["attendance", "Asistencia", ClipboardCheck],
  ["progress", "Avance de obra", BarChart3],
  ["documents", "Documentos", FolderOpen],
  ["reports", "Reportes", FileBarChart],
  ["users", "Usuarios y roles", UserRound],
  ["settings", "Configuración", Settings],
] as const;

const pageMeta: Record<View, [string, string]> = {
  dashboard: ["Resumen operacional", "Visión general de todas tus obras y equipos"],
  projects: ["Gestión de obras", "Administra la cartera completa de proyectos"],
  workers: ["Gestión de trabajadores", "Dotación, asignaciones y antecedentes laborales"],
  attendance: ["Control de asistencia", "Registro diario y cumplimiento por obra"],
  progress: ["Avance de obra", "Seguimiento físico y registro fotográfico"],
  documents: ["Gestión documental", "Biblioteca central de documentos y permisos"],
  reports: ["Reportes", "Indicadores ejecutivos listos para presentar"],
  users: ["Usuarios y roles", "Crea perfiles y define sus niveles de acceso"],
  settings: ["Configuración", "Perfil de empresa y preferencias de la plataforma"],
};

function Badge({ children, tone = "blue" }: { children: React.ReactNode; tone?: string }) {
  const tones: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700 ring-blue-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    orange: "bg-amber-50 text-amber-700 ring-amber-100",
    gray: "bg-slate-100 text-slate-600 ring-slate-200",
    red: "bg-red-50 text-red-700 ring-red-100",
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${tones[tone]}`}>{children}</span>;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-slate-200/80 bg-white shadow-card ${className}`}>{children}</div>;
}

function PageTitle({ view, onAction }: { view: View; onAction?: () => void }) {
  const [title, subtitle] = pageMeta[view];
  const action = view === "projects" ? "Nueva obra" : view === "workers" ? "Nuevo trabajador" : view === "documents" ? "Subir documento" : "";
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-[.15em] text-brand">Videla Constructora</p>
        <h1 className="text-2xl font-bold tracking-tight text-navy md:text-[28px]">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {action && <button onClick={onAction} className="flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"><Plus size={17} />{action}</button>}
    </div>
  );
}

function Stat({ label, value, note, icon: Icon, color }: { label: string; value: string; note: string; icon: typeof Building2; color: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div className={`rounded-lg p-2.5 ${color}`}><Icon size={20} /></div>
        <MoreHorizontal size={18} className="text-slate-300" />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <span className="text-2xl font-bold text-navy">{value}</span>
        <span className="text-[11px] font-semibold text-emerald-600">{note}</span>
      </div>
    </Card>
  );
}

function Dashboard() {
  const bars = [42, 49, 46, 55, 60, 58, 67, 72, 70, 76, 81, 84];
  return (
    <div className="fade-in">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat label="Obras activas" value="9" note="+2 este año" icon={Building2} color="bg-blue-50 text-brand" />
        <Stat label="Trabajadores activos" value="39" note="+4,2%" icon={Users} color="bg-indigo-50 text-indigo-600" />
        <Stat label="Asistencia hoy" value="91,1%" note="41 de 45" icon={ClipboardCheck} color="bg-emerald-50 text-emerald-600" />
        <Stat label="Avance promedio" value="57%" note="+6% mensual" icon={BarChart3} color="bg-amber-50 text-amber-600" />
        <Stat label="Docs. pendientes" value="12" note="3 urgentes" icon={FileText} color="bg-rose-50 text-rose-600" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div><h2 className="font-bold text-navy">Avance consolidado</h2><p className="text-xs text-slate-500">Evolución promedio de obras activas</p></div>
            <button className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold text-slate-600">Últimos 12 meses <ChevronDown size={14} /></button>
          </div>
          <div className="chart-grid relative mt-7 flex h-60 items-end gap-2 rounded-lg border-b border-l border-slate-200 px-4 pt-3">
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
              <polyline fill="none" stroke="#1769e0" strokeWidth="3" vectorEffect="non-scaling-stroke" points={bars.map((v, i) => `${(i / 11) * 100}%,${100 - v}%`).join(" ")} />
            </svg>
            {bars.map((v, i) => <div key={i} className="group relative z-10 flex h-full flex-1 items-end"><div className="w-full rounded-t bg-blue-100/70 transition hover:bg-blue-200" style={{ height: `${v}%` }}><span className="absolute -top-5 hidden text-[10px] font-bold group-hover:block">{v}%</span></div></div>)}
          </div>
          <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase text-slate-400">{["Jul", "Ago", "Sep", "Oct", "Nov", "Dic", "Ene", "Feb", "Mar", "Abr", "May", "Jun"].map(x => <span key={x}>{x}</span>)}</div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between"><div><h2 className="font-bold text-navy">Estado de obras</h2><p className="text-xs text-slate-500">Distribución de la cartera</p></div><Activity className="text-brand" size={20} /></div>
          <div className="mx-auto my-6 grid h-40 w-40 place-items-center rounded-full" style={{ background: "conic-gradient(#1769e0 0 66%, #f59e0b 66% 82%, #94a3b8 82% 92%, #10b981 92%)" }}>
            <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-center"><div><b className="text-3xl text-navy">12</b><p className="text-[10px] text-slate-400">OBRAS</p></div></div>
          </div>
          {[["En ejecución", "8", "bg-brand"], ["Planificación", "2", "bg-orange"], ["En pausa", "1", "bg-slate-400"], ["Finalizada", "1", "bg-emerald-500"]].map(x => <div key={x[0]} className="flex items-center border-t py-2.5 text-sm"><span className={`mr-2 h-2 w-2 rounded-full ${x[2]}`} /><span className="flex-1 text-slate-600">{x[0]}</span><b>{x[1]}</b></div>)}
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
        <Card>
          <div className="flex items-center justify-between border-b p-5"><div><h2 className="font-bold text-navy">Obras prioritarias</h2><p className="text-xs text-slate-500">Proyectos con actividad reciente</p></div><button className="text-xs font-bold text-brand">Ver todas</button></div>
          <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{["Obra", "Responsable", "Estado", "Avance"].map(x => <th className="px-5 py-3" key={x}>{x}</th>)}</tr></thead><tbody>{projects.slice(0, 5).map(p => <tr key={p.id} className="border-t"><td className="px-5 py-3"><b className="text-navy">{p.name}</b><p className="text-xs text-slate-400">{p.city}</p></td><td className="px-5 py-3 text-slate-600">{p.manager}</td><td className="px-5 py-3"><Badge tone="green">{p.status}</Badge></td><td className="px-5 py-3"><div className="flex items-center gap-3"><div className="h-1.5 w-24 rounded bg-slate-100"><div className="h-full rounded bg-brand" style={{width:`${p.progress}%`}} /></div><b className="text-xs">{p.progress}%</b></div></td></tr>)}</tbody></table></div>
        </Card>
        <Card className="p-5">
          <h2 className="font-bold text-navy">Últimas actividades</h2><p className="mb-4 text-xs text-slate-500">Movimientos recientes del equipo</p>
          {[
            ["Se cargó informe de avance N°14", "Edificio Parque Oriente", "Hace 18 min", FileText],
            ["Asistencia registrada: 42 personas", "Condominio Los Alerces", "Hace 1 h", Check],
            ["Nueva observación de seguridad", "Bodegas Industriales Norte", "Hace 2 h", ShieldCheck],
            ["Avance actualizado a 63%", "Clínica Veterinaria Central", "Ayer, 17:42", BarChart3],
          ].map(([a,b,c,I], i) => { const Icon = I as typeof FileText; return <div key={i} className="flex gap-3 border-t py-3 first:border-0"><div className="mt-1 rounded-full bg-blue-50 p-2 text-brand"><Icon size={14} /></div><div><p className="text-xs font-semibold text-navy">{a as string}</p><p className="text-[11px] text-slate-500">{b as string}</p><p className="mt-1 text-[10px] text-slate-400">{c as string}</p></div></div>})}
        </Card>
      </div>
    </div>
  );
}

function Toolbar({ placeholder, search, setSearch, extra }: { placeholder: string; search: string; setSearch: (v:string)=>void; extra?: React.ReactNode }) {
  return <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center"><div className="relative flex-1"><Search className="absolute left-3 top-2.5 text-slate-400" size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={placeholder} className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm outline-none focus:border-brand focus:bg-white" /></div>{extra}</div>;
}

function Projects() {
  const [search, setSearch] = useState("");
  const rows = projects.filter(p => `${p.name} ${p.city} ${p.client}`.toLowerCase().includes(search.toLowerCase()));
  return <Card className="overflow-hidden fade-in"><Toolbar placeholder="Buscar por obra, ciudad o cliente..." search={search} setSearch={setSearch} extra={<select className="rounded-lg border px-3 py-2 text-sm"><option>Todos los estados</option><option>En ejecución</option><option>Planificación</option></select>} />
    <div className="overflow-x-auto scrollbar"><table className="w-full min-w-[1050px] text-left text-sm"><thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-400"><tr>{["Obra / ubicación","Cliente","Responsable","Inicio","Término estimado","Estado","Avance","Acciones"].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{rows.map(p=><tr key={p.id} className="border-t hover:bg-slate-50/70"><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded-lg bg-blue-50 p-2 text-brand"><Building2 size={18}/></div><div><b className="text-navy">{p.name}</b><p className="text-xs text-slate-400">{p.city}</p></div></div></td><td className="px-4 py-3 text-slate-600">{p.client}</td><td className="px-4 py-3 text-slate-600">{p.manager}</td><td className="px-4 py-3 text-slate-500">{p.start}</td><td className="px-4 py-3 text-slate-500">{p.end}</td><td className="px-4 py-3"><Badge tone={p.status==="Finalizada"?"green":p.status==="En pausa"?"orange":p.status==="Planificación"?"gray":"blue"}>{p.status}</Badge></td><td className="px-4 py-3"><b>{p.progress}%</b></td><td className="px-4 py-3"><div className="flex gap-1"><button className="rounded p-1.5 text-brand hover:bg-blue-50"><ChevronRight size={17}/></button><button className="rounded p-1.5 text-slate-500 hover:bg-slate-100"><Pencil size={16}/></button><button className="rounded p-1.5 text-red-500 hover:bg-red-50"><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>
    <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-slate-500"><span>Mostrando {rows.length} de 12 obras</span><div className="flex gap-1"><button className="rounded border px-3 py-1">Anterior</button><button className="rounded bg-brand px-3 py-1 text-white">1</button><button className="rounded border px-3 py-1">Siguiente</button></div></div>
  </Card>;
}

function Workers() {
  const [search,setSearch]=useState(""); const [selected,setSelected]=useState<typeof workers[0]|null>(null);
  const rows=workers.filter(w=>`${w.name} ${w.rut} ${w.role}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="fade-in"><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{[["Dotación total","45",Users],["Activos","39",Check],["Con licencia","4",CalendarDays],["Inactivos","2",Clock3]].map(([a,b,I],i)=>{const Icon=I as typeof Users;return <Card key={a as string} className="flex items-center gap-3 p-4"><div className={`rounded-lg p-2 ${i===1?"bg-emerald-50 text-emerald-600":"bg-blue-50 text-brand"}`}><Icon size={19}/></div><div><p className="text-xs text-slate-500">{a as string}</p><b className="text-xl text-navy">{b as string}</b></div></Card>})}</div><Card className="mt-5 overflow-hidden"><Toolbar placeholder="Buscar trabajador por nombre, RUT o cargo..." search={search} setSearch={setSearch}/><div className="overflow-x-auto scrollbar"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{["Trabajador","RUT","Cargo","Obra asignada","Ingreso","Estado",""].map(x=><th className="px-4 py-3" key={x}>{x}</th>)}</tr></thead><tbody>{rows.slice(0,15).map(w=><tr onClick={()=>setSelected(w)} key={w.id} className="cursor-pointer border-t hover:bg-blue-50/40"><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-bold text-white">{w.name.split(" ").map(x=>x[0]).join("")}</div><b className="text-navy">{w.name}</b></div></td><td className="px-4 py-3 text-slate-500">{w.rut}</td><td className="px-4 py-3">{w.role}</td><td className="px-4 py-3 text-slate-500">{w.project}</td><td className="px-4 py-3 text-slate-500">{w.joined}</td><td className="px-4 py-3"><Badge tone={w.status==="Activo"?"green":w.status==="Licencia"?"orange":"gray"}>{w.status}</Badge></td><td><ChevronRight size={17}/></td></tr>)}</tbody></table></div></Card>
    {selected&&<div className="fixed inset-0 z-50 flex justify-end bg-navy/30" onClick={()=>setSelected(null)}><aside onClick={e=>e.stopPropagation()} className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl"><button onClick={()=>setSelected(null)} className="float-right rounded-full border p-2"><X size={18}/></button><div className="mt-8 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-navy text-xl font-bold text-white">{selected.name.split(" ").map(x=>x[0]).join("")}</div><div><h2 className="text-xl font-bold text-navy">{selected.name}</h2><p className="text-sm text-slate-500">{selected.role}</p><Badge tone="green">{selected.status}</Badge></div></div><h3 className="mt-8 border-b pb-2 text-sm font-bold">Datos laborales</h3>{[["RUT",selected.rut],["Fecha de ingreso",selected.joined],["Obra asignada",selected.project],["Cargo",selected.role]].map(x=><div key={x[0]} className="flex justify-between border-b py-3 text-sm"><span className="text-slate-500">{x[0]}</span><b className="max-w-[60%] text-right">{x[1]}</b></div>)}<h3 className="mt-8 text-sm font-bold">Historial de asistencia</h3>{["Hoy, 07:42","13 Jun, 07:38","12 Jun, 07:51","11 Jun, 07:44"].map((x,i)=><div key={x} className="mt-2 flex items-center rounded-lg bg-slate-50 p-3 text-sm"><Check className="mr-3 text-emerald-500" size={17}/><span className="flex-1">{x}</span><b>{i===0?"En obra":"17:58"}</b></div>)}</aside></div>}
  </div>;
}

function Attendance() {
  const today=workers.slice(0,12);
  return <div className="fade-in"><div className="grid gap-4 sm:grid-cols-3"><Stat label="Presentes" value="41" note="91,1% dotación" icon={Check} color="bg-emerald-50 text-emerald-600"/><Stat label="Ausentes" value="2" note="-1 vs. ayer" icon={X} color="bg-red-50 text-red-500"/><Stat label="Licencias / vacaciones" value="2" note="4,4% dotación" icon={CalendarDays} color="bg-amber-50 text-amber-600"/></div><Card className="mt-5 overflow-hidden"><div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between"><div><h2 className="font-bold text-navy">Registro diario</h2><p className="text-xs text-slate-500">Domingo, 14 de junio de 2026</p></div><div className="flex gap-2"><select className="max-w-[220px] rounded-lg border px-3 py-2 text-sm"><option>Todas las obras</option>{projects.slice(0,6).map(p=><option key={p.id}>{p.name}</option>)}</select><button className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">Registrar asistencia</button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[750px] text-left text-sm"><thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{["Trabajador","Obra","Entrada","Salida","Estado","Horas"].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{today.map((w,i)=><tr key={w.id} className="border-t"><td className="px-4 py-3 font-semibold text-navy">{w.name}</td><td className="px-4 py-3 text-slate-500">{w.project}</td><td className="px-4 py-3 font-mono">{i===7?"--:--":w.entry}</td><td className="px-4 py-3 font-mono">{i<3?"--:--":`17:${String(35+i).padStart(2,"0")}`}</td><td className="px-4 py-3"><Badge tone={i===7?"red":i===10?"orange":"green"}>{i===7?"Ausente":i===10?"Licencia":"Presente"}</Badge></td><td className="px-4 py-3">{i<3?"En curso":i===7||i===10?"—":"9h 12m"}</td></tr>)}</tbody></table></div></Card></div>;
}

function Progress() {
  const [project,setProject]=useState(projects[0]);
  const stages=[["Excavación",100],["Cimientos",100],["Estructura",92],["Albañilería",68],["Instalaciones",41],["Terminaciones",12]];
  return <div className="fade-in"><div className="mb-5 flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row sm:items-center"><div className="rounded-lg bg-blue-50 p-2 text-brand"><Building2/></div><div className="flex-1"><label className="text-[10px] font-bold uppercase text-slate-400">Proyecto seleccionado</label><select value={project.id} onChange={e=>setProject(projects[Number(e.target.value)-1])} className="block w-full bg-transparent text-lg font-bold text-navy outline-none">{projects.map(p=><option value={p.id} key={p.id}>{p.name}</option>)}</select></div><Badge tone="blue">{project.status}</Badge></div><div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]"><Card className="p-5"><div className="flex items-center justify-between"><div><h2 className="font-bold text-navy">Avance general</h2><p className="text-xs text-slate-500">{project.start} — {project.end}</p></div><b className="text-3xl text-brand">{project.progress}%</b></div><div className="my-5 h-3 rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-blue-700 to-blue-400" style={{width:`${project.progress}%`}}/></div><div className="mt-7 space-y-5">{stages.map(([name,value])=><div key={name as string}><div className="mb-2 flex justify-between text-sm"><span className="font-semibold">{name as string}</span><b className="text-brand">{value}%</b></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-full rounded-full ${value===100?"bg-emerald-500":"bg-brand"}`} style={{width:`${value}%`}}/></div></div>)}</div></Card><Card className="overflow-hidden"><div className="border-b p-5"><h2 className="font-bold text-navy">Registro fotográfico</h2><p className="text-xs text-slate-500">Últimas evidencias en terreno</p></div><div className="grid grid-cols-2 gap-3 p-4">{["Estructura norte","Losa piso 8","Instalaciones","Fachada poniente"].map((x,i)=><div key={x} className="group relative h-36 overflow-hidden rounded-lg bg-gradient-to-br from-slate-700 via-blue-900 to-slate-400 p-3"><div className="absolute inset-x-5 bottom-0 top-8 border-x-4 border-slate-300/50 bg-[linear-gradient(90deg,transparent_48%,rgba(255,255,255,.25)_50%,transparent_52%)]"/><div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy p-3 pt-10 text-xs font-bold text-white">{x}<p className="font-normal text-slate-300">{10+i} Jun 2026</p></div></div>)}</div><button className="mx-4 mb-4 flex w-[calc(100%-2rem)] items-center justify-center gap-2 rounded-lg border border-dashed border-brand py-3 text-sm font-bold text-brand"><Upload size={16}/>Agregar fotografías</button></Card></div></div>;
}

function Documents() {
  const [search,setSearch]=useState(""); const [category,setCategory]=useState("Todas");
  const rows=documents.filter(d=>(category==="Todas"||d.category===category)&&`${d.name} ${d.project}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="fade-in"><div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-5">{["Contratos","Planos","Permisos","Informes","Certificaciones"].map((x,i)=><button onClick={()=>setCategory(category===x?"Todas":x)} key={x} className={`rounded-xl border p-4 text-left ${category===x?"border-brand bg-blue-50":"bg-white"}`}><FolderOpen className={i===2?"text-orange":"text-brand"} size={20}/><b className="mt-3 block text-sm">{x}</b><span className="text-xs text-slate-400">{20} archivos</span></button>)}</div><Card className="overflow-hidden"><Toolbar placeholder="Buscar documentos..." search={search} setSearch={setSearch} extra={<button className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold"><Download size={16}/>Exportar</button>}/><div className="overflow-x-auto"><table className="w-full min-w-[800px] text-left text-sm"><thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{["Documento","Categoría","Obra","Actualizado","Tamaño","Estado",""].map(x=><th key={x} className="px-4 py-3">{x}</th>)}</tr></thead><tbody>{rows.slice(0,16).map(d=><tr key={d.id} className="border-t hover:bg-slate-50"><td className="px-4 py-3"><div className="flex items-center gap-3"><div className="rounded bg-red-50 p-2 text-red-500"><FileText size={17}/></div><b className="text-navy">{d.name}</b></div></td><td className="px-4 py-3"><Badge tone="gray">{d.category}</Badge></td><td className="px-4 py-3 text-slate-500">{d.project}</td><td className="px-4 py-3 text-slate-500">{d.date}</td><td className="px-4 py-3">{d.size}</td><td className="px-4 py-3"><Badge tone={d.status==="Pendiente"?"orange":"green"}>{d.status}</Badge></td><td className="px-4 py-3"><button className="rounded p-2 hover:bg-blue-50"><Download size={16}/></button></td></tr>)}</tbody></table></div><div className="border-t p-3 text-xs text-slate-500">Mostrando {Math.min(rows.length,16)} de {rows.length} documentos</div></Card></div>;
}

function Reports() {
  return <div className="fade-in"><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{reports.map((r,i)=><Card key={r[0]} className="group p-5 hover:border-blue-300"><div className="flex justify-between"><div className={`rounded-lg p-2.5 ${i%3===0?"bg-blue-50 text-brand":i%3===1?"bg-emerald-50 text-emerald-600":"bg-amber-50 text-amber-600"}`}><FileBarChart size={21}/></div><Badge tone={r[3]==="Revisar"?"orange":"green"}>{r[3]}</Badge></div><h3 className="mt-5 font-bold text-navy">{r[0]}</h3><p className="mt-1 text-xs text-slate-500">{r[1]} · {r[2]}</p><div className="mt-5 flex gap-2"><button className="flex-1 rounded-lg bg-navy py-2 text-xs font-bold text-white">Ver reporte</button><button className="rounded-lg border px-3 text-slate-500"><Download size={16}/></button></div></Card>)}</div><Card className="mt-5 p-5"><div className="flex items-center justify-between"><div><h2 className="font-bold text-navy">Indicadores clave</h2><p className="text-xs text-slate-500">Comparativo últimos seis meses</p></div><Badge>Junio 2026</Badge></div><div className="mt-6 grid h-52 grid-cols-6 items-end gap-4 border-b border-l px-4">{[["Ene",62,78],["Feb",68,81],["Mar",71,83],["Abr",75,87],["May",80,89],["Jun",84,91]].map(x=><div key={x[0] as string} className="flex h-full items-end justify-center gap-1"><div className="w-5 rounded-t bg-blue-200" style={{height:`${x[1]}%`}}/><div className="w-5 rounded-t bg-brand" style={{height:`${x[2]}%`}}/><span className="absolute mt-6 translate-y-5 text-[10px] text-slate-400">{x[0]}</span></div>)}</div><div className="mt-8 flex justify-center gap-5 text-xs"><span><i className="mr-2 inline-block h-2 w-2 bg-blue-200"/>Avance</span><span><i className="mr-2 inline-block h-2 w-2 bg-brand"/>Asistencia</span></div></Card></div>;
}

function Login({ onLogin }: { onLogin: (profile: Profile) => void }) {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState(ADMIN_PASSWORD);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const stored = localStorage.getItem("videla-profiles");
    const savedProfiles: Profile[] = stored ? JSON.parse(stored) : [];
    const profiles = [...defaultProfiles, ...savedProfiles.filter(item => item.role !== "Administrador")];
    const profile = profiles.find(item =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      item.password === password &&
      item.status === "Activo"
    );
    if (!profile) {
      setError("Correo o contraseña incorrectos, o perfil inactivo.");
      return;
    }
    localStorage.setItem("videla-session", JSON.stringify(profile));
    if (remember) localStorage.setItem("videla-remember-email", email);
    else localStorage.removeItem("videla-remember-email");
    onLogin(profile);
  }

  useEffect(() => {
    const remembered = localStorage.getItem("videla-remember-email");
    if (remembered) setEmail(remembered);
  }, []);

  return (
    <div className="min-h-screen bg-navy lg:grid lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden min-h-screen overflow-hidden p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(23,105,224,.5),transparent_35%),linear-gradient(145deg,#0b1f3a_20%,#102d55_100%)]" />
        <div className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -right-10 h-[380px] w-[380px] rounded-full border border-white/10" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center overflow-hidden rounded-xl bg-white">
            <img src="/videla-constructora-logo.png" alt="Videla Constructora" className="h-full w-full scale-[2.35] object-cover object-left" />
          </div>
          <div><b className="text-xl">Videla Constructora</b><p className="text-xs uppercase tracking-[.2em] text-blue-200">Videla Human Skills</p></div>
        </div>
        <div className="relative z-10 max-w-xl">
          <Badge tone="blue">Plataforma de gestión empresarial</Badge>
          <h1 className="mt-6 text-5xl font-bold leading-tight">Control total de tus obras, en un solo lugar.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-blue-100">Gestiona proyectos, equipos, asistencia, documentación y avance operacional con información centralizada.</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[["12", "Obras demo"], ["45", "Trabajadores"], ["100", "Documentos"]].map(item => <div key={item[1]} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur"><b className="text-2xl">{item[0]}</b><p className="text-xs text-blue-200">{item[1]}</p></div>)}
          </div>
        </div>
        <p className="relative z-10 text-xs text-blue-200">© 2026 Videla Human Skills. Gestión inteligente para la construcción.</p>
      </section>
      <section className="flex min-h-screen items-center justify-center bg-slate-50 p-5 sm:p-10">
        <Card className="w-full max-w-md p-6 sm:p-8">
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <img src="/videla-constructora-logo.png" alt="Videla Constructora" className="h-12 w-28 rounded border object-contain" />
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-brand"><KeyRound size={22} /></div>
          <h2 className="mt-5 text-2xl font-bold text-navy">Bienvenido</h2>
          <p className="mt-1 text-sm text-slate-500">Ingresa a la plataforma de Videla Constructora.</p>
          <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="block text-xs font-bold text-slate-600">Correo electrónico
              <input value={email} onChange={event => { setEmail(event.target.value); setError(""); }} type="email" required className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100" />
            </label>
            <label className="block text-xs font-bold text-slate-600">Contraseña
              <span className="relative mt-2 block">
                <input value={password} onChange={event => { setPassword(event.target.value); setError(""); }} type={showPassword ? "text" : "password"} required className="w-full rounded-lg border border-slate-200 px-3 py-3 pr-11 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-blue-100" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-slate-400">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </span>
            </label>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600"><input checked={remember} onChange={event => setRemember(event.target.checked)} type="checkbox" className="accent-brand" /> Recordar correo</label>
              <button type="button" className="font-bold text-brand">¿Olvidaste tu clave?</button>
            </div>
            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{error}</p>}
            <button type="submit" className="w-full rounded-lg bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">Iniciar sesión</button>
          </form>
          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50 p-3 text-xs text-blue-800">
            <b>Acceso administrador demo</b>
            <p className="mt-1">{ADMIN_EMAIL}</p>
            <p>Clave: {ADMIN_PASSWORD}</p>
          </div>
        </Card>
      </section>
    </div>
  );
}

function UserManagement({ profiles, setProfiles }: { profiles: Profile[]; setProfiles: (profiles: Profile[]) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Supervisor de obra" });
  const roles = Array.from(new Set(["Administrador", "Supervisor de obra", "Recursos humanos", "Prevencionista", "Solo lectura", ...profiles.map(profile => profile.role)]));

  function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    const next = [...profiles, { id: Date.now(), ...form, status: "Activo" as const }];
    setProfiles(next);
    localStorage.setItem("videla-profiles", JSON.stringify(next));
    setForm({ name: "", email: "", password: "", role: "Supervisor de obra" });
    setShowForm(false);
  }

  function toggleProfile(id: number) {
    const next = profiles.map(profile => profile.id === id && profile.email !== ADMIN_EMAIL ? { ...profile, status: profile.status === "Activo" ? "Inactivo" as const : "Activo" as const } : profile);
    setProfiles(next);
    localStorage.setItem("videla-profiles", JSON.stringify(next));
  }

  return <div className="fade-in">
    <div className="mb-5 grid gap-4 sm:grid-cols-3">
      <Stat label="Usuarios creados" value={String(profiles.length)} note="Perfiles del sistema" icon={Users} color="bg-blue-50 text-brand" />
      <Stat label="Usuarios activos" value={String(profiles.filter(profile => profile.status === "Activo").length)} note="Con acceso habilitado" icon={Check} color="bg-emerald-50 text-emerald-600" />
      <Stat label="Roles configurados" value={String(roles.length)} note="Asignables por admin" icon={ShieldCheck} color="bg-amber-50 text-amber-600" />
    </div>
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-bold text-navy">Perfiles de acceso</h2><p className="text-xs text-slate-500">Administra credenciales, estado y rol de cada usuario.</p></div>
        <button onClick={() => setShowForm(true)} className="flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-white"><UserPlus size={17} />Crear perfil</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-slate-50 text-[10px] uppercase text-slate-400"><tr>{["Usuario", "Correo", "Rol", "Estado", "Acceso"].map(item => <th key={item} className="px-5 py-3">{item}</th>)}</tr></thead>
          <tbody>{profiles.map(profile => <tr key={profile.id} className="border-t">
            <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-navy text-xs font-bold text-white">{profile.name.split(" ").map(part => part[0]).slice(0, 2).join("")}</div><b className="text-navy">{profile.name}</b></div></td>
            <td className="px-5 py-4 text-slate-500">{profile.email}</td>
            <td className="px-5 py-4"><Badge tone={profile.role === "Administrador" ? "blue" : "gray"}>{profile.role}</Badge></td>
            <td className="px-5 py-4"><Badge tone={profile.status === "Activo" ? "green" : "red"}>{profile.status}</Badge></td>
            <td className="px-5 py-4"><button disabled={profile.email === ADMIN_EMAIL} onClick={() => toggleProfile(profile.id)} className="rounded-lg border px-3 py-1.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40">{profile.status === "Activo" ? "Desactivar" : "Activar"}</button></td>
          </tr>)}</tbody>
        </table>
      </div>
    </Card>
    {showForm && <div className="fixed inset-0 z-[70] grid place-items-center bg-navy/50 p-4" onClick={() => setShowForm(false)}>
      <form onSubmit={saveProfile} onClick={event => event.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <button type="button" onClick={() => setShowForm(false)} className="float-right rounded-full border p-2"><X size={17} /></button>
        <h2 className="text-xl font-bold text-navy">Crear perfil de usuario</h2>
        <p className="mt-1 text-sm text-slate-500">Define sus credenciales y el rol que tendrá en la plataforma.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold text-slate-600">Nombre completo<input required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} className="mt-2 w-full rounded-lg border px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" /></label>
          <label className="text-xs font-bold text-slate-600">Correo electrónico<input required type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} className="mt-2 w-full rounded-lg border px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" /></label>
          <label className="text-xs font-bold text-slate-600">Clave temporal<input required minLength={6} value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} className="mt-2 w-full rounded-lg border px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" /></label>
          <label className="text-xs font-bold text-slate-600">Rol
            <input required list="roles-list" value={form.role} onChange={event => setForm({ ...form, role: event.target.value })} className="mt-2 w-full rounded-lg border px-3 py-2.5 text-sm font-normal outline-none focus:border-brand" />
            <datalist id="roles-list">{roles.map(role => <option key={role} value={role} />)}</datalist>
          </label>
        </div>
        <p className="mt-3 text-xs text-slate-500">Puedes escribir un rol nuevo o seleccionar uno existente.</p>
        <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setShowForm(false)} className="rounded-lg border px-4 py-2 text-sm font-semibold">Cancelar</button><button className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">Crear usuario</button></div>
      </form>
    </div>}
  </div>;
}

function SettingsView() {
  const [saved,setSaved]=useState(false);
  return <div className="fade-in grid gap-5 xl:grid-cols-[1fr_340px]"><Card className="p-6"><h2 className="font-bold text-navy">Perfil de empresa</h2><p className="text-xs text-slate-500">Información visible en reportes y documentos</p><div className="mt-6 grid gap-5 sm:grid-cols-2">{[["Nombre de empresa","Videla Constructora SpA"],["RUT empresa","77.845.320-1"],["Dirección","Av. Apoquindo 6410, Las Condes"],["Teléfono","+56 2 2890 4410"],["Correo","contacto@videlaconstructora.cl"],["Ciudad","Santiago, Chile"]].map(x=><label key={x[0]} className="text-xs font-semibold text-slate-600">{x[0]}<input defaultValue={x[1]} className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-normal outline-none focus:border-brand"/></label>)}</div><div className="mt-6 flex justify-end"><button onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000)}} className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white">{saved?<><Check size={17}/>Cambios guardados</>: "Guardar cambios"}</button></div></Card><div className="space-y-5"><Card className="p-5"><p className="text-xs font-bold uppercase text-slate-400">Logo corporativo</p><img src="/videla-constructora-logo.png" alt="Videla Constructora" className="mt-4 w-full rounded-lg border object-contain"/><button className="mt-3 w-full rounded-lg border py-2 text-xs font-bold">Cambiar logo</button></Card><Card className="p-5"><div className="flex items-center gap-3"><div className="rounded-lg bg-emerald-50 p-2 text-emerald-600"><ShieldCheck/></div><div><b className="text-sm text-navy">Plan Empresa</b><p className="text-xs text-slate-500">12 obras · 5 administradores</p></div></div><button className="mt-4 w-full rounded-lg bg-navy py-2 text-xs font-bold text-white">Administrar suscripción</button></Card></div></div>;
}

function Modal({ view, close }: { view: View; close: ()=>void }) {
  const title=view==="projects"?"Crear nueva obra":view==="workers"?"Agregar trabajador":"Subir documento";
  return <div className="fixed inset-0 z-[60] grid place-items-center bg-navy/40 p-4" onClick={close}><div onClick={e=>e.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"><button onClick={close} className="float-right rounded-full border p-2"><X size={17}/></button><h2 className="text-xl font-bold text-navy">{title}</h2><p className="mt-1 text-sm text-slate-500">Completa la información para continuar.</p><div className="mt-6 grid gap-4 sm:grid-cols-2">{["Nombre","Responsable","Ubicación","Cliente","Fecha de inicio","Estado"].map(x=><label key={x} className="text-xs font-semibold text-slate-600">{x}<input placeholder={`Ingresar ${x.toLowerCase()}`} className="mt-1.5 w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:border-brand"/></label>)}</div><div className="mt-6 flex justify-end gap-2"><button onClick={close} className="rounded-lg border px-4 py-2 text-sm font-semibold">Cancelar</button><button onClick={close} className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white">Guardar</button></div></div></div>;
}

export function VidelaConstructoraApp() {
  const [view,setView]=useState<View>("dashboard"); const [mobile,setMobile]=useState(false); const [modal,setModal]=useState(false);
  const [session, setSession] = useState<Profile | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [profiles, setProfiles] = useState<Profile[]>(defaultProfiles);

  useEffect(() => {
    const storedProfiles = localStorage.getItem("videla-profiles");
    const savedProfiles: Profile[] = storedProfiles ? JSON.parse(storedProfiles) : [];
    const migratedProfiles = [...defaultProfiles, ...savedProfiles.filter(profile => profile.role !== "Administrador")];
    setProfiles(migratedProfiles);
    localStorage.setItem("videla-profiles", JSON.stringify(migratedProfiles));
    const storedSession = localStorage.getItem("videla-session");
    if (storedSession) {
      const savedSession: Profile = JSON.parse(storedSession);
      if (savedSession.role !== "Administrador") setSession(savedSession);
      else localStorage.removeItem("videla-session");
    }
    setAuthChecked(true);
  }, []);

  function logout() {
    localStorage.removeItem("videla-session");
    setSession(null);
    setView("dashboard");
  }

  const content=useMemo(()=>({
    dashboard:<Dashboard/>,projects:<Projects/>,workers:<Workers/>,attendance:<Attendance/>,
    progress:<Progress/>,documents:<Documents/>,reports:<Reports/>,
    users:<UserManagement profiles={profiles} setProfiles={setProfiles}/>,settings:<SettingsView/>
  })[view],[view, profiles]);

  if (!authChecked) return <div className="grid min-h-screen place-items-center bg-navy text-sm font-bold text-white">Cargando Videla Constructora...</div>;
  if (!session) return <Login onLogin={setSession} />;

  const visibleNav = session.role === "Administrador" ? nav : nav.filter(item => item[0] !== "users");
  return <div className="min-h-screen bg-[#f4f7fb]">
    {mobile&&<div onClick={()=>setMobile(false)} className="fixed inset-0 z-30 bg-navy/40 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-navy text-white transition-transform lg:translate-x-0 ${mobile?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-5"><div className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-lg bg-white"><img src="/videla-constructora-logo.png" className="h-full w-full scale-[2.4] object-cover object-left" alt="Videla Constructora"/></div><div><b className="text-[15px]">Videla Constructora</b><p className="text-[9px] uppercase tracking-[.16em] text-blue-200">Videla Human Skills</p></div></div>
      <nav className="scrollbar flex-1 space-y-1 overflow-y-auto p-3"><p className="px-3 pb-2 pt-3 text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Gestión operacional</p>{visibleNav.map(([id,label,Icon])=><button key={id} onClick={()=>{setView(id);setMobile(false)}} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${view===id?"bg-brand font-semibold text-white shadow-lg shadow-blue-950/20":"text-slate-300 hover:bg-white/5 hover:text-white"}`}><Icon size={18}/><span className="flex-1">{label}</span>{view===id&&<ChevronRight size={14}/>}</button>)}</nav>
      <div className="border-t border-white/10 p-4"><div className="flex items-center gap-3 rounded-lg bg-white/5 p-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-orange text-xs font-bold text-navy">{session.name.split(" ").map(part => part[0]).slice(0,2).join("")}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold">{session.name}</p><p className="truncate text-[10px] text-slate-400">{session.role}</p></div><button onClick={logout} title="Cerrar sesión" className="rounded p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"><LogOut size={16}/></button></div></div>
    </aside>
    <div className="lg:pl-[248px]">
      <header className="sticky top-0 z-20 flex h-[76px] items-center border-b border-slate-200 bg-white/95 px-4 backdrop-blur md:px-7"><button onClick={()=>setMobile(true)} className="mr-3 rounded-lg border p-2 lg:hidden"><Menu size={20}/></button><div className="hidden max-w-md flex-1 md:block"><div className="relative"><Search className="absolute left-3 top-2.5 text-slate-400" size={17}/><input className="w-full rounded-lg bg-slate-100 py-2 pl-10 pr-3 text-sm outline-none" placeholder="Buscar obras, trabajadores o documentos..."/></div></div><div className="ml-auto flex items-center gap-2"><button className="hidden rounded-lg border p-2 text-slate-500 sm:block"><CircleHelp size={19}/></button><button className="relative rounded-lg border p-2 text-slate-500"><Bell size={19}/><span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-orange ring-2 ring-white"/></button><div className="ml-2 hidden border-l pl-4 sm:block"><p className="text-xs font-bold text-navy">Videla Constructora</p><p className="text-[10px] text-slate-400">Plan Empresa</p></div></div></header>
      <main className="p-4 md:p-7"><PageTitle view={view} onAction={()=>setModal(true)}/>{content}</main>
    </div>
    {modal&&<Modal view={view} close={()=>setModal(false)}/>}
  </div>;
}
