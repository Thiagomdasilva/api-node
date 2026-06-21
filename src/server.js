require("dotenv").config();

const app = require("./app");
const sequelize = require("./config/mysql");
const conectarMongo = require("./config/mongo");

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    console.log("MySQL conectado.");

    await sequelize.sync();

    await conectarMongo();

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });

  } catch (erro) {
    console.error("Erro ao iniciar a aplicação:");
    console.error(erro);
  }
}

iniciarServidor();