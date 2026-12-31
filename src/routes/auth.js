const express = require('express');
const db = require('../db');

const router = express.Router();

const COUNTRIES = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'Japan'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// A session can outlive its user (e.g. data/users.json was deleted), so check that the user still exists.
function isLoggedIn(req) {
  return Boolean(req.session.userId && db.findById(req.session.userId));
}

function requireAuth(req, res, next) {
  if (isLoggedIn(req)) return next();
  req.session.flash = { type: 'error', message: 'Please log in to access that page.' };
  res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
}

function redirectIfLoggedIn(req, res, next) {
  if (isLoggedIn(req)) return res.redirect('/dashboard');
  next();
}

// Only allow same-site relative redirects after login. Browsers treat "\" as "/" and strip tabs/newlines,
// so "/\evil.com" is as unsafe as "//evil.com".
function safeNext(next) {
  return typeof next === 'string' && /^\/(?!\/)[^\\\x00-\x1f]*$/.test(next) ? next : '/dashboard';
}

function validateSignup(body) {
  const errors = {};
  if (!body.firstName?.trim()) errors.firstName = 'First name is required';
  if (!body.lastName?.trim()) errors.lastName = 'Last name is required';
  if (!body.email?.trim()) errors.email = 'Email is required';
  else if (!EMAIL_RE.test(body.email.trim())) errors.email = 'Enter a valid email address';
  else if (db.findByEmail(body.email)) errors.email = 'An account with this email already exists';
  if (body.phone && !/^\d{10}$/.test(body.phone)) errors.phone = 'Phone number must be 10 digits';
  if (!body.password) errors.password = 'Password is required';
  else if (!PASSWORD_RE.test(body.password))
    errors.password = 'Password must be at least 8 characters with upper, lower, number and special character';
  if (body.confirmPassword !== body.password) errors.confirmPassword = 'Passwords do not match';
  if (!['male', 'female', 'other'].includes(body.gender)) errors.gender = 'Please select a gender';
  if (!COUNTRIES.includes(body.country)) errors.country = 'Please select a country';
  if (body.terms !== 'on') errors.terms = 'You must accept the terms and conditions';
  return errors;
}

router.get('/signup', redirectIfLoggedIn, (req, res) => {
  res.render('pages/signup', { title: 'Sign Up', countries: COUNTRIES, values: {}, errors: {} });
});

router.post('/signup', redirectIfLoggedIn, (req, res) => {
  const errors = validateSignup(req.body);
  if (Object.keys(errors).length) {
    const { password, confirmPassword, ...values } = req.body;
    return res.status(400).render('pages/signup', { title: 'Sign Up', countries: COUNTRIES, values, errors });
  }
  db.createUser(req.body);
  req.session.flash = { type: 'success', message: 'Account created successfully. Please log in.' };
  res.redirect('/login');
});

router.get('/login', redirectIfLoggedIn, (req, res) => {
  // Logout destroys the session, so its message can't be carried by the session flash.
  if (req.query.loggedOut === '1' && !res.locals.flash) {
    res.locals.flash = { type: 'success', message: 'You have been logged out.' };
  }
  res.render('pages/login', { title: 'Login', email: '', error: null, next: req.query.next || '' });
});

router.post('/login', redirectIfLoggedIn, (req, res, next) => {
  const { email = '', password = '', remember } = req.body;
  const renderError = (error) =>
    res.status(401).render('pages/login', { title: 'Login', email, error, next: req.body.next || '' });

  if (!email.trim() || !password) return renderError('Email and password are required');
  const user = db.findByEmail(email);
  if (!user || !db.verifyPassword(user, password)) return renderError('Invalid email or password');

  // Regenerate to prevent session fixation.
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userId = user.id;
    if (remember === 'on') req.session.cookie.maxAge = 1000 * 60 * 60 * 24 * 30;
    req.session.flash = { type: 'success', message: `Welcome back, ${user.firstName}!` };
    res.redirect(safeNext(req.body.next));
  });
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('apa.sid');
    res.redirect('/login?loggedOut=1');
  });
});

router.get('/dashboard', requireAuth, (req, res) => {
  const { passwordHash, ...user } = db.findById(req.session.userId);
  res.render('pages/dashboard', { title: 'Dashboard', user });
});

module.exports = router;
module.exports.requireAuth = requireAuth;
