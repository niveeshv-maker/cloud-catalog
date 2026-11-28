const express = require('express');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 8080;

// Serves public/index.html at "/" when running locally
app.use(express.static('public'));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/services', (req, res) => {
  res.json([
    { serviceId: 1, serviceName: 'Amazon EC2',       category: 'IaaS', pricingModel: 'Pay-as-you-go' },
    { serviceId: 2, serviceName: 'AWS Lambda',       category: 'PaaS', pricingModel: 'Pay-per-execution' },
    { serviceId: 3, serviceName: 'Amazon S3',        category: 'IaaS', pricingModel: 'Pay-per-GB stored' },
    { serviceId: 4, serviceName: 'Google Cloud Run', category: 'PaaS', pricingModel: 'Pay-per-request' }
  ]);
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'Operational',
    developer: 'NIVEESH V',
    environment: 'Cloud PaaS'
  });
});

// Start the server only when run directly (node server.js).
// On Vercel the file is imported, so the exported app is used instead.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;