const express = require("express");
const app = express();
const PORT = 4000;
const veterinarioRoutes = require("./routes/veterinarioRoutes");
require("./config/db");
const cors = require('cors');

app.use(express.json());
app.use(cors());
app.use("/veterinarios", veterinarioRoutes);


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

