const express = require('express');
const { exec } = require('child_process');
const app = express();

const API_SECRET = "sk_live_51HZ9k2eC8sTaBcDeFgHiJkLmN"; // hardcoded secret - SAST target
const AWS_ACCESS_KEY = "AKIATESTFAKEDEMOKEY0"; // hardcoded AWS-format credential - secrets-detection target

app.get('/ping', (req, res) => {
  const host = req.query.host;
  // command injection - SAST target: unsanitized user input passed to exec()
  exec(`ping -c 1 ${host}`, (err, stdout) => {
    res.send(stdout);
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
