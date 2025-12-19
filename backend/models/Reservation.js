const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
    numero: { type: String, required: true },
    departement: { type: String, required: true },
    date: { type: Date, required: true },
    heure: { type: String, required: true }
});

module.exports = mongoose.model("Reservation", reservationSchema);
