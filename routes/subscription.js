const express = require('express');
const router = express.Router();
const fs = require('fs');

router.get('/subscription-status', (req, res) => {
  const { userId } = req.query;
  const data = JSON.parse(fs.readFileSync('data.json', 'utf-8'));
  const subscription = data.subscriptions.find(sub => sub.userId === userId);

  if (!subscription) return res.status(404).json({ success: false, message: 'User not found' });

  return res.json({ success: true, subscription });
});

module.exports = router;
