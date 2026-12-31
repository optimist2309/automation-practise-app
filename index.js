const app = require('./src/app');
const db = require('./src/db');

const PORT = process.env.PORT || 3000;

db.seed();

app.listen(PORT, () => {
  console.log(`Automation Practise App running at http://localhost:${PORT}`);
  console.log('Demo login: testuser@example.com / Test@1234');
});
