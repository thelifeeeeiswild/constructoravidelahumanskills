export const projects = [
  ["Edificio Parque Oriente", "Santiago", "Inmobiliaria Andes", "Carlos Muñoz", "15 Ene 2025", "20 Dic 2026", "En ejecución", 68],
  ["Condominio Los Alerces", "Viña del Mar", "Grupo Costa", "María José Rojas", "03 Mar 2025", "15 Ago 2026", "En ejecución", 54],
  ["Centro Médico Limache", "Limache", "Red Salud Marga Marga", "Felipe Soto", "22 Abr 2025", "30 Nov 2026", "En ejecución", 41],
  ["Bodegas Industriales Norte", "Antofagasta", "Logística Atacama", "Paula Contreras", "10 Feb 2025", "18 Jun 2026", "En ejecución", 82],
  ["Plaza Comercial Quillota", "Quillota", "Rentas del Valle", "Rodrigo Díaz", "12 May 2025", "24 Feb 2027", "En ejecución", 35],
  ["Clínica Veterinaria Central", "Concepción", "Grupo Vetsur", "Daniela Vera", "01 Jul 2025", "12 Sep 2026", "En ejecución", 63],
  ["Torres Nueva Providencia", "Santiago", "Urbana Capital", "Tomás Silva", "18 Ago 2025", "30 Mar 2027", "Planificación", 12],
  ["Hotel Bahía Pacífico", "Viña del Mar", "Hoteles del Pacífico", "Ignacio Morales", "09 Nov 2024", "28 Oct 2026", "En ejecución", 74],
  ["Parque Solar La Chimba", "Antofagasta", "Energía Clara", "Valentina Núñez", "17 Jun 2025", "22 Ene 2027", "En pausa", 27],
  ["Liceo Técnico Bicentenario", "Limache", "Municipalidad de Limache", "Jorge Araya", "05 Ene 2024", "14 Dic 2025", "Finalizada", 100],
  ["Centro Logístico El Belloto", "Quillota", "Transportes Ruta 5", "Constanza Leiva", "02 Sep 2025", "19 Jul 2027", "Planificación", 8],
  ["Edificio Costanera Sur", "Concepción", "Inmobiliaria Bío Bío", "Matías Fuentes", "21 Oct 2024", "25 Ago 2026", "En ejecución", 79],
].map((p, i) => ({ id: i + 1, name: p[0] as string, city: p[1] as string, client: p[2] as string, manager: p[3] as string, start: p[4] as string, end: p[5] as string, status: p[6] as string, progress: p[7] as number }));

const firstNames = ["Sebastián", "Camila", "Cristóbal", "Fernanda", "Nicolás", "Valentina", "Diego", "Javiera", "Matías", "Francisca", "Benjamín", "Catalina", "Felipe", "Daniela", "Tomás"];
const lastNames = ["González", "Pérez", "Soto", "Rojas", "Muñoz", "Contreras", "Silva", "Martínez", "Sepúlveda", "Araya", "Vera", "Morales", "Leiva", "Fuentes", "Navarro"];
const roles = ["Maestro primera", "Jornal", "Carpintero", "Enfierrador", "Electricista", "Prevencionista", "Capataz", "Operador grúa", "Gasfíter"];
export const workers = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: `${firstNames[i % firstNames.length]} ${lastNames[(i * 3) % lastNames.length]}`,
  rut: `${12 + (i % 9)}.${String(345678 + i * 791).slice(0, 3)}.${String(345678 + i * 791).slice(3)}-${i % 10}`,
  role: roles[i % roles.length],
  project: projects[i % 9].name,
  status: i % 11 === 0 ? "Licencia" : i % 7 === 0 ? "Inactivo" : "Activo",
  entry: `${String(7 + (i % 2)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}`,
  joined: `${String((i % 27) + 1).padStart(2, "0")}/${String((i % 12) + 1).padStart(2, "0")}/202${2 + (i % 4)}`,
}));

const categories = ["Contratos", "Planos", "Permisos", "Informes", "Certificaciones"];
export const documents = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `${categories[i % 5]} · ${projects[i % 12].name} · ${String(i + 1).padStart(3, "0")}`,
  category: categories[i % 5],
  project: projects[i % 12].name,
  date: `${String((i % 27) + 1).padStart(2, "0")} Jun 2026`,
  size: `${(1.2 + (i % 8) * 0.7).toFixed(1)} MB`,
  status: i % 8 === 0 ? "Pendiente" : "Vigente",
}));

export const reports = [
  ["Resumen ejecutivo mensual", "Consolidado", "Junio 2026", "Actualizado"],
  ["Asistencia por obra", "Asistencia", "Junio 2026", "Actualizado"],
  ["Avance físico y financiero", "Avance", "Mayo 2026", "Actualizado"],
  ["Dotación de trabajadores", "Personas", "Junio 2026", "Actualizado"],
  ["Desviaciones de planificación", "Obras", "Q2 2026", "Revisar"],
  ["Cumplimiento documental", "Documentos", "Junio 2026", "Actualizado"],
];
