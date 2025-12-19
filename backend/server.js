const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/reservations", require("./routes/reservationRoutes"));

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connecté ✅");
        app.listen(process.env.PORT, () => 
            console.log(`Serveur démarré sur le port ${process.env.PORT}`)
        );
    })
    .catch(err => console.error("Erreur MongoDB:", err));
