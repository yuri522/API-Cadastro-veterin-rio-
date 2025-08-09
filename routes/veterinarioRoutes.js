const express = require("express");
const router = express.Router();
const veterinarioController = require("../controllers/veterinarioController");

router.post("/", veterinarioController.cadastrarVeterinario);
router.get("/", veterinarioController.listarVeterinarios);

module.exports = router;
