const app = require('./src/app');
const db = require('./src/db');

const PORT = process.env.PORT || 3000;

db.seed();

app.listen(PORT, () => {
  console.log(`Automation Practise App running at http://localhost:${PORT}`);
  console.log('Demo login: testuser@example.com / Test@1234');
});

// Node ignores these signals when it is a container's main process, which makes "docker stop" hang for 10 seconds.
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => process.exit(0));
