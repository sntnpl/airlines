const express = require("express");
const router = express.Router();
const clientes = require("../data/clientes.json");

// Listar todos os clientes
router.get("/", (req, res) => {
  res.json(clientes);
});

// Buscar cliente por ID
router.get("/:id", (req, res) => {
  const cliente = clientes.find((c) => c.id === parseInt(req.params.id));
  if (cliente) {
    res.json(cliente);
  } else {
    res.status(404).json({ erro: "Cliente não encontrado" });
  }
});

module.exports = router;
