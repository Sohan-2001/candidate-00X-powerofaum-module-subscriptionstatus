router.post('/update-subscription', (req, res) => {
  const { userId, newPlan, effectiveDate } = req.body;
  const data = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

  const index = data.subscriptions.findIndex(sub => sub.userId === userId);
  if (index === -1) return res.status(404).json({ success: false, message: 'User not found' });

  data.subscriptions[index].plan = newPlan;
  data.subscriptions[index].effectiveDate = effectiveDate;

  fs.writeFileSync('data.json', JSON.stringify(data, null, 2));

  return res.json({ success: true, subscription: data.subscriptions[index] });
});
