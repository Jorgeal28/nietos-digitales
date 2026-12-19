// Función del servidor (Vercel). Recibe la conversación desde la app y la envía a Gemini.
// La clave de Gemini se guarda en Vercel como variable de entorno GEMINI_API_KEY y nunca llega al navegador.
// Si un modelo está saturado, prueba con el siguiente.
const MODELS = [process.env.GEMINI_MODEL || 'gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Solo POST' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'Falta GEMINI_API_KEY' });

  const { system = '', messages = [], json = false } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
    return res.status(400).json({ error: 'Mensajes no válidos' });
  }
  const contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '').slice(0, 2500) }],
  }));

  const body = {
    systemInstruction: { parts: [{ text: String(system).slice(0, 4000) }] },
    contents,
    generationConfig: { temperature: 0.4, maxOutputTokens: 600, ...(json ? { responseMimeType: 'application/json' } : {}) },
  };

  let last = 'No se pudo conectar con Gemini';
  for (const model of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body),
      });
      const data = await r.json();
      if (!r.ok) { last = data?.error?.message || 'Error de Gemini'; continue; }
      const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
      if (text) return res.status(200).json({ text, model });
      last = 'Respuesta vacía';
    } catch (e) { last = 'No se pudo conectar con Gemini'; }
  }
  return res.status(502).json({ error: last });
}
