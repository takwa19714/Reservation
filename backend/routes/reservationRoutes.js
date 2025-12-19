const express = require("express");
const Reservation = require("../models/Reservation");
const router = express.Router();

// GET all reservations
router.get("/", async (req, res) => {
    try {
        const reservations = await Reservation.find();
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST create a reservation
router.post("/", async (req, res) => {
    const { numero, departement, date, heure } = req.body;

    // Validation simple
    if (!numero || !departement || !date || !heure) {
        return res.status(400).json({ message: "Tous les champs sont obligatoires" });
    }

    const newRes = new Reservation({ numero, departement, date, heure });

    try {
        const savedRes = await newRes.save();
        res.status(201).json(savedRes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT update a reservation
router.put("/:id", async (req, res) => {
    try {
        const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ message: "Réservation non trouvée" });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a reservation
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Reservation.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Réservation non trouvée" });
        res.json({ message: "Supprimé avec succès" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
