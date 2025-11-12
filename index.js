const express = require('express');
const app = express();

app.use(express.json()); // for reading JSON data

// Sample test route
app.get('/', (req, res) => {
  res.send('Ride Hailing API is running 🚗');
});

// Example endpoint
app.post('/users', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Missing fields' });
  }
  res.status(201).json({ message: 'User registered successfully!' });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
