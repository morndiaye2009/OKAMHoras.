import { useState } from "react";

export default function App() {
  const projects = [
    "quesa carpinteria",
    "4602 AW Sueca Erik y Bianca",
    "00coop",
    "5509AW Sebastian Denia",
    "nave",
  ];

  const activities = [
    "01 Contabilidad",
    "02 Gestión",
    "03 Presupuesto",
  ];

  const [records, setRecords] = useState([
    {
      worker: "Juan",
      project: "quesa carpinteria",
      activity: "02 Gestión",
      hours: 8,
      description: "Llamadas y coordinación",
      date: "19/05/2026",
    },
  ]);

  const [form, setForm] = useState({
    project: projects[0],
    activity: activities[0],
    other: "",
    hours: "",
    description: "",
  });

  function save() {
    const newRecord = {
      worker: "Usuario",
      project: form.project,
      activity: form.other || form.activity,
      hours: Number(form.hours),
      description: form.description,
      date: new Date().toLocaleDateString(),
    };

    setRecords([newRecord, ...records]);

    alert("Guardado");
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>OKAMHoras</h1>

      <h2>Nuevo registro</h2>

      <select
        value={form.project}
        onChange={(e) => setForm({ ...form, project: e.target.value })}
      >
        {projects.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>

      <br />

      <select
        value={form.activity}
        onChange={(e) => setForm({ ...form, activity: e.target.value })}
      >
        {activities.map((a) => (
          <option key={a}>{a}</option>
        ))}
      </select>

      <br />

      <input
        placeholder="Otra actividad"
        onChange={(e) => setForm({ ...form, other: e.target.value })}
      />

      <br />

      <input
        placeholder="Horas"
        type="number"
        onChange={(e) => setForm({ ...form, hours: e.target.value })}
      />

      <br />

      <textarea
        placeholder="Descripción"
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <br />

      <button onClick={save}>Guardar</button>

      <h2>Registros</h2>

      {records.map((r, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: 5, padding: 5 }}>
          <b>{r.project}</b>
          <p>{r.activity}</p>
          <p>{r.hours} horas</p>
          <p>{r.description}</p>
          <p>{r.date}</p>
        </div>
      ))}
    </div>
  );
}
