export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Lütfen tüm alanları doldurun.' });
    }

    const scriptUrl = 'https://script.google.com/macros/s/AKfycbwO6NrIhP0iPHzIwui-LH2zxRI8L9xE9-vq_X6XDFN36zoIgujNNvGXaQdI7oMJUHuUjg/exec';

    const response = await fetch(scriptUrl, {
      method: 'POST',
      body: JSON.stringify({ name, email, message }),
      // Node.js fetch doesn't need 'no-cors' mode like browsers do for simple text responses
    });

    const result = await response.json();

    if (result.success) {
      return res.status(200).json({ success: true, message: 'Mesajınız başarıyla iletildi!' });
    } else {
      throw new Error(result.error);
    }
    
  } catch (error) {
    console.error("Google Sheets Error:", error);
    return res.status(500).json({ error: 'Sunucu hatası. Mesaj kaydedilemedi.' });
  }
}
