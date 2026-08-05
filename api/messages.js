export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Very simple security check (The password is sent via a query parameter or header)
  const authHeader = req.headers['authorization'];
  if (authHeader !== 'Bearer kamiladmin2026') {
    return res.status(401).json({ error: 'Yetkisiz erişim' });
  }

  try {
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbwO6NrIhP0iPHzIwui-LH2zxRI8L9xE9-vq_X6XDFN36zoIgujNNvGXaQdI7oMJUHuUjg/exec';
    
    // Fetch from Google Apps Script
    const response = await fetch(scriptUrl);
    const data = await response.json();
    
    if (data.success) {
      return res.status(200).json({ success: true, messages: data.messages || [] });
    } else {
      throw new Error(data.error);
    }
  } catch (error) {
    console.error("Google Sheets Error:", error);
    return res.status(500).json({ error: 'Mesajlar getirilemedi.' });
  }
}
