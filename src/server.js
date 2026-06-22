const express = require('express');
const cors = require('cors');
require('dotenv').config();

const equipamentoRoutes = require('./routes/equipamentoRoutes');
const cidadeRoutes = require('./routes/cidadeRoutes');
const funcionarioRoutes = require('./routes/funcionarioRoutes');
const servicoRoutes = require('./routes/servicoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/equipamentos', equipamentoRoutes);
app.use('/cidades', cidadeRoutes);
app.use('/funcionarios', funcionarioRoutes);
app.use('/servicos', servicoRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));