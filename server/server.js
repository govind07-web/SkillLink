const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const labourRoute = require('./routes/labourRoute');
const customerRoute = require('./routes/customerRoute');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/labour', labourRoute);
app.use('/api/customer', customerRoute);
const authRoute = require('./routes/authRoute');
app.use('/api/auth', authRoute);
// MongoDB Connect and Server Start
mongoose.connect('mongodb://localhost:27017/recruitz', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  app.listen(5000, () => console.log('Server running on port 5000'));
}).catch(err => console.error('MongoDB Error:', err));
