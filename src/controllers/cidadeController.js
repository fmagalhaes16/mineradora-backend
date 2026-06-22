const supabase = require('../config/supabaseClient');

const listar = async (req, res) => {
  const { data, error } = await supabase.from('cidades').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
};

const criar = async (req, res) => {
  const { nome } = req.body;
  const { data, error } = await supabase
    .from('cidades')
    .insert([{ nome }])
    .select();
  if (error) return res.status(500).json({ error });
  res.json(data);
};

module.exports = { listar, criar };