const Veterinario = require("../models/veterinario");

// Cadastrar veterinário
exports.cadastrarVeterinario = async (req, res) => {
  try {
    if (!req.body.nome || !req.body.crmv || !req.body.email) {
      return res.status(400).json({ erro: "Preencha os campos obrigatórios: nome, CRMV e email." });
    }

    const novoVeterinario = new Veterinario(req.body);
    await novoVeterinario.save();

    res.status(201).json({ mensagem: "Veterinário cadastrado com sucesso!" });
  } catch (erro) {
    res.status(500).json({ erro: "Erro ao cadastrar veterinário: " + erro.message });
  }
};


// Listar todos os veterinários
exports.listarVeterinarios = async (req, res) => {
  try {
    const veterinarios = await Veterinario.find();
    res.status(200).json(veterinarios);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};
