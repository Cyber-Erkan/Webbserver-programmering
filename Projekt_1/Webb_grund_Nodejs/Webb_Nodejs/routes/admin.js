
const express = require('express');
const router = express.Router();

// STEG 1: Hårdkodat användarnamn + lösenord (INTE säkert på riktigt)
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123'; // byt till vad du vill

// GET /admin/login  -> visa inloggningssidan
router.get('/login', (req, res) => {
res.render('admin/login', { errorMessage: null });
});

// POST /admin/login  -> ta emot formuläret
router.post('/login', (req, res) => {
const { username, password } = req.body;

if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    // Här kan man sätta sessions etc. men för steg 1 räcker ett enkelt svar
    return res.send('<h1>Välkommen till admin-sidan!</h1><p>Du är inloggad.</p>');
}

  // Fel uppgifter -> visa formulär igen med felmeddelande
res.status(401).render('admin/login', {
    errorMessage: 'Fel användarnamn eller lösenord.',
});
});

module.exports = router;