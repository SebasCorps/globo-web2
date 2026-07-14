const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// WARNING: Hardcoded admin credentials - intentionally insecure for demo purposes
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123' };

const db = new sqlite3.Database(path.join(__dirname, '..', 'data.db'), () => {
  console.log('Connected to database');
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT
  )`);
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/products', (req, res) => {
  res.render('products');
});

app.get('/contact', (req, res) => {
  res.render('contact', { submitted: false });
});

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  // VULNERABILITY: Building SQL with string concatenation (SQL Injection, CWE-89)
  const query = `INSERT INTO messages (name, email, message) VALUES ('${name}', '${email}', '${message}')`;
  db.run(query, (err) => {
    if (err) {
      console.error(err.message);
    }
    // VULNERABILITY: Rendering unsanitized user input (Stored XSS, CWE-79)
    res.render('contact', { submitted: true, name });
  });
});

app.get('/security-demos', (req, res) => {
  res.render('security-demos');
});

// VULNERABILITY: Hardcoded credential check, no rate limiting, no hashing (CWE-798)
app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    res.json({ status: 'ok', message: 'Welcome, admin' });
  } else {
    res.status(401).json({ status: 'error', message: 'Invalid credentials' });
  }
});

app.listen(PORT, () => {
  console.log(`Globomantics Code Review Assistant running on port ${PORT}`);
  console.log('Admin credentials:', ADMIN_CREDENTIALS);
});
