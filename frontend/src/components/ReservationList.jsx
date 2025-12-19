import { deleteReservation } from "../api/reservationAPI";

export default function ReservationList({ reservations, onEdit, refresh }) {
  return (
    <div className="card">
      <h2>Réservations</h2>

      {reservations.map((r) => (
        <div key={r._id} className="item">
          <p>
            <b>{r.numero}</b> – {r.departement} <br />
            {new Date(r.date).toLocaleDateString()} à {r.heure}
          </p>

          <div>
            <button onClick={() => onEdit(r)}>✏️</button>
            <button onClick={async () => {
              await deleteReservation(r._id);
              refresh();
            }}>🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
}
