const mongoose = require('mongoose');

const ProdutoSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    preco: { type: Number, required: true, min: 0 },
    categoria: { type: String, default: '' },
    imagem: { type: String, default: '' },
    descricao: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Produto', ProdutoSchema);
