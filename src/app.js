const path = require('path');
const express = require('express');
const session = require('express-session');

const { sections } = require('./pages');
const db = require('./db');
const authRoutes = require('./routes/auth');
const elementRoutes = require('./routes/elements');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use(
  session({
    name: 'apa.sid',
    secret: process.env.SESSION_SECRET || 'automation-practise-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 2 },
  })
);

// Expose the current user, nav sections and one-shot flash message to every view.
app.use((req, res, next) => {
  const user = req.session.userId ? db.findById(req.session.userId) : null;
  res.locals.currentUser = user ? { id: user.id, firstName: user.firstName, email: user.email } : null;
  res.locals.sections = sections;
  res.locals.currentPath = req.path;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
});

app.get('/', (req, res) => res.render('pages/home', { title: 'Home' }));

app.use(authRoutes);
app.use(elementRoutes);

app.use((req, res) => res.status(404).render('pages/not-found', { title: 'Page Not Found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).render('pages/error', { title: 'Error', message: err.message || 'Something went wrong' });
});

module.exports = app;
