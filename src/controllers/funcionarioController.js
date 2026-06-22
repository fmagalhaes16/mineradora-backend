const supabase = require('../config/supabaseClient');

const listar = async (req, res) => {
  const { data, error } = await supabase.from('funcionarios').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
};

const criar = async (req, res) => {
  const { nome, cargo, cidade_id } = req.body;
  const { data, error } = await supabase
    .from('funcionarios')
    .insert([{ nome, cargo, cidade_id }])
    .select();
  if (error) return res.status(500).json({ error });
  res.json(data);
};

module.exports = { listar, criar };