const mongoose = require("mongoose");

async function conectarMongo() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado.");
  } catch (erro) {
    console.error("Erro ao conectar no MongoDB:");
    console.error(erro);
    process.exit(1);
  }
}

module.exports = conectarMongo;