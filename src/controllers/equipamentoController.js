const supabase = require('../config/supabaseClient');

const listar = async (req, res) => {
  const { data, error } = await supabase.from('equipamentos').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
};

const criar = async (req, res) => {
  console.log('Body recebido:', req.body);
  const { nome, setor } = req.body;
  const { data, error } = await supabase
    .from('equipamentos')
    .insert([{ nome, setor }])
    .select();
  console.log('Erro Supabase:', error);
  console.log('Data Supabase:', data);
  if (error) return res.status(500).json({ error });
  res.json(data);
};

module.exports = { listar, criar };