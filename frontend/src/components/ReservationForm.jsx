import { useState, useEffect } from "react";
import { createReservation, updateReservation } from "../api/reservationAPI";

export default function ReservationForm({ selected, refresh }) {
  const [form, setForm] = useState({
    numero: "",
    departement: "",
    date: "",
    heure: "",
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selected) {
      await updateReservation(selected._id, form);
    } else {
      await createReservation(form);
    }
    refresh();
    setForm({ numero: "", departement: "", date: "", heure: "" });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{selected ? "Modifier" : "Ajouter"} réservation</h2>

      <input name="numero" placeholder="Salle / Matériel" value={form.numero} onChange={handleChange} />
      <input name="departement" placeholder="Département" value={form.departement} onChange={handleChange} />
      <input type="date" name="date" value={form.date?.slice(0,10)} onChange={handleChange} />
      <input type="time" name="heure" value={form.heure} onChange={handleChange} />

      <button type="submit">Enregistrer</button>
    </form>
  );
}
