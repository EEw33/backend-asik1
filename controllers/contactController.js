const fs = require('fs');
const path = require('path');

const viewsDir = path.join(__dirname, '..', 'views');
const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

function showContact(req, res) {
  res.sendFile(path.join(viewsDir, 'contact.html'));
}

// Returns the saved messages; a missing or empty file means no messages yet.
function readMessages() {
  if (!fs.existsSync(messagesFile)) return [];
  const text = fs.readFileSync(messagesFile, 'utf8');
  if (text.trim() === '') return [];
  const messages = JSON.parse(text);
  if (!Array.isArray(messages)) throw new Error('messages.json must contain an array');
  return messages;
}

function submitContact(req, res) {
  console.log(req.body);
  const body = req.body || {};
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const message = String(body.message ?? '').trim();

  const missing = [];
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!message) missing.push('message');
  if (missing.length > 0) {
    return res.status(400).send(`Missing required fields: ${missing.join(', ')}`);
  }

  // Sync read + write: no other request can run in between, so no message gets lost.
  let messages;
  try {
    messages = readMessages();
  } catch (err) {
    // The file is broken: do not overwrite it, or every old message would be lost.
    console.error('Cannot parse', messagesFile, err.message);
    return res.status(500).send('Could not save your message. Please try again later.');
  }

  messages.push({ name, email, message, date: new Date().toISOString() });
  fs.mkdirSync(path.dirname(messagesFile), { recursive: true });
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Message sent</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="container">
    <section class="card">
      <h1>Thank you!</h1>
      <p>Your message has been saved.</p>
      <a href="/contact" class="btn">Back to Contact</a>
    </section>
  </main>
</body>
</html>`);
}

module.exports = { showContact, submitContact };
