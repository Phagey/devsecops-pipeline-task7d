const express = require('express');
const { exec } = require('child_process');
const vault = require('node-vault')({
  apiVersion: 'v1',
  endpoint: process.env.VAULT_ADDR || 'http://127.0.0.1:8200',
  token: process.env.VAULT_TOKEN,
});

const app = express();

let secrets = {};

async function loadSecrets() {
  const result = await vault.read('secret/data/devsecops-pipeline-task7d/api_keys');
  secrets = result.data.data;
  console.log('Secrets loaded from Vault (values not logged)');
}

app.get('/ping', (req, res) => {
  const host = req.query.host;
  // command injection - SAST target: unsanitized user input passed to exec()
  exec(`ping -c 1 ${host}`, (err, stdout) => {
    res.send(stdout);
  });
});

loadSecrets()
  .then(() => {
    app.listen(3000, () => console.log('Server running on port 3000'));
  })
  .catch((err) => {
    console.error('Failed to load secrets from Vault:', err.message);
    process.exit(1);
  });
