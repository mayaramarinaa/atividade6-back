require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// rotas dos produtos
app.use('/produtos', require('./routes/produtos'));

app.get('/', (req, res) => {
  res.send('API de Moda funcionando');
});

// conecta no MongoDB e depois liga o servidor
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB');
    const porta = process.env.PORT || 3000;
    app.listen(porta, () => console.log('Servidor rodando na porta ' + porta));
  })
  .catch(erro => console.log('Erro ao conectar no MongoDB:', erro.message));
