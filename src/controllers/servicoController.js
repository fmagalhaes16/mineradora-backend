const supabase = require('../config/supabaseClient');

const listar = async (req, res) => {
  const { data, error } = await supabase.from('servicos').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
};

const criar = async (req, res) => {
  const { descricao, data: dataServico, equipamento_id, funcionario_id } = req.body;
  const { data, error } = await supabase
    .from('servicos')
    .insert([{ descricao, data: dataServico, equipamento_id, funcionario_id }])
    .select();
  if (error) return res.status(500).json({ error });
  res.json(data);
};

module.exports = { listar, criar };