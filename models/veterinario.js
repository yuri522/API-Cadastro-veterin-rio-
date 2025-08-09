const mongoose = require("mongoose");

const veterinarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  crmv: { type: String, required: true, unique: true }, // Registro profissional
  telefone: { type: String },
  email: { type: String, required: true, unique: true },
  especialidade: { type: String },
  dataCadastro: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Veterinario", veterinarioSchema);
