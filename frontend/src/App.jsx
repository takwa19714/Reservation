import { useEffect, useState } from "react";
import { getReservations } from "./api/reservationAPI";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";
import "./App.css";

function App() {
  const [reservations, setReservations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [theme, setTheme] = useState("light");

  const loadData = async () => {
    const res = await getReservations();
    setReservations(res.data);
    setSelected(null);
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    document.body.className = theme === "light" ? "dark" : "light";
  };

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1>RESERVIO</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </header>

      {/* MAIN */}
      <main className="layout">
        <ReservationForm selected={selected} refresh={loadData} />
        <ReservationList
          reservations={reservations}
          onEdit={setSelected}
          refresh={loadData}
        />
      </main>
    </div>
  );
}

export default App;
