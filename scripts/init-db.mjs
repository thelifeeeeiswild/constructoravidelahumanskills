import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

mkdirSync("database", { recursive: true });
const db = new DatabaseSync(join("database", "videla-constructora-demo.db"));

db.exec(`
  DROP TABLE IF EXISTS projects;
  DROP TABLE IF EXISTS workers;
  DROP TABLE IF EXISTS documents;
  DROP TABLE IF EXISTS reports;
  CREATE TABLE projects (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    client TEXT NOT NULL,
    manager TEXT NOT NULL,
    status TEXT NOT NULL,
    progress INTEGER NOT NULL
  );
  CREATE TABLE workers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    rut TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL,
    project_id INTEGER,
    status TEXT NOT NULL,
    FOREIGN KEY(project_id) REFERENCES projects(id)
  );
  CREATE TABLE documents (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    project_id INTEGER,
    status TEXT NOT NULL,
    FOREIGN KEY(project_id) REFERENCES projects(id)
  );
  CREATE TABLE reports (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    period TEXT NOT NULL,
    status TEXT NOT NULL
  );
`);

const projectNames = [
  ["Edificio Parque Oriente", "Santiago", "Inmobiliaria Andes", "Carlos Muñoz", "En ejecución", 68],
  ["Condominio Los Alerces", "Viña del Mar", "Grupo Costa", "María José Rojas", "En ejecución", 54],
  ["Centro Médico Limache", "Limache", "Red Salud Marga Marga", "Felipe Soto", "En ejecución", 41],
  ["Bodegas Industriales Norte", "Antofagasta", "Logística Atacama", "Paula Contreras", "En ejecución", 82],
  ["Plaza Comercial Quillota", "Quillota", "Rentas del Valle", "Rodrigo Díaz", "En ejecución", 35],
  ["Clínica Veterinaria Central", "Concepción", "Grupo Vetsur", "Daniela Vera", "En ejecución", 63],
  ["Torres Nueva Providencia", "Santiago", "Urbana Capital", "Tomás Silva", "Planificación", 12],
  ["Hotel Bahía Pacífico", "Viña del Mar", "Hoteles del Pacífico", "Ignacio Morales", "En ejecución", 74],
  ["Parque Solar La Chimba", "Antofagasta", "Energía Clara", "Valentina Núñez", "En pausa", 27],
  ["Liceo Técnico Bicentenario", "Limache", "Municipalidad de Limache", "Jorge Araya", "Finalizada", 100],
  ["Centro Logístico El Belloto", "Quillota", "Transportes Ruta 5", "Constanza Leiva", "Planificación", 8],
  ["Edificio Costanera Sur", "Concepción", "Inmobiliaria Bío Bío", "Matías Fuentes", "En ejecución", 79]
];
const insertProject = db.prepare("INSERT INTO projects VALUES (?, ?, ?, ?, ?, ?, ?)");
projectNames.forEach((p, i) => insertProject.run(i + 1, ...p));

const firstNames = ["Sebastián", "Camila", "Cristóbal", "Fernanda", "Nicolás", "Valentina", "Diego", "Javiera", "Matías", "Francisca", "Benjamín", "Catalina", "Felipe", "Daniela", "Tomás"];
const lastNames = ["González", "Pérez", "Soto", "Rojas", "Muñoz", "Contreras", "Silva", "Martínez", "Sepúlveda", "Araya", "Vera", "Morales", "Leiva", "Fuentes", "Navarro"];
const roles = ["Maestro primera", "Jornal", "Carpintero", "Enfierrador", "Electricista", "Prevencionista", "Capataz", "Operador grúa", "Gasfíter"];
const insertWorker = db.prepare("INSERT INTO workers VALUES (?, ?, ?, ?, ?, ?)");
for (let i = 0; i < 45; i++) {
  insertWorker.run(i + 1, `${firstNames[i % 15]} ${lastNames[(i * 3) % 15]}`, `${12 + (i % 9)}.${345 + i}.${678 + i}-${i % 10}`, roles[i % 9], (i % 9) + 1, i % 11 === 0 ? "Licencia" : "Activo");
}

const categories = ["Contratos", "Planos", "Permisos", "Informes", "Certificaciones"];
const insertDocument = db.prepare("INSERT INTO documents VALUES (?, ?, ?, ?, ?)");
for (let i = 0; i < 100; i++) {
  const category = categories[i % 5];
  insertDocument.run(i + 1, `${category} · ${projectNames[i % 12][0]} · ${String(i + 1).padStart(3, "0")}`, category, (i % 12) + 1, i % 8 === 0 ? "Pendiente" : "Vigente");
}

const reportRows = [
  ["Resumen ejecutivo mensual", "Consolidado", "Junio 2026", "Actualizado"],
  ["Asistencia por obra", "Asistencia", "Junio 2026", "Actualizado"],
  ["Avance físico y financiero", "Avance", "Mayo 2026", "Actualizado"],
  ["Dotación de trabajadores", "Personas", "Junio 2026", "Actualizado"],
  ["Desviaciones de planificación", "Obras", "Q2 2026", "Revisar"],
  ["Cumplimiento documental", "Documentos", "Junio 2026", "Actualizado"]
];
const insertReport = db.prepare("INSERT INTO reports VALUES (?, ?, ?, ?, ?)");
reportRows.forEach((r, i) => insertReport.run(i + 1, ...r));

console.log("SQLite demo creada: 12 obras, 45 trabajadores, 100 documentos y 6 reportes.");
db.close();
