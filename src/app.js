const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {

    res.json({

        mensagem: "API funcionando!"

    });

});

app.use("/usuarios", userRoutes);

module.exports = app;