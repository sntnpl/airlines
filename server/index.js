const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Rotas
const clientesRoutes = require("./routes/clientes");
app.use("/api/clientes", clientesRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
