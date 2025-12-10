const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const labourRoute = require('./routes/labourRoute');
const customerRoute = require('./routes/customerRoute');
const newsRoutes = require('./routes/newsRoutes');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/uploads', express.static('uploads'));

// Routes

app.use('/api/labour', labourRoute);
app.use('/api/customer', customerRoute);
const applyJobRoutes = require('./routes/applyJobRoutes');
app.use('/api/applyjobs', applyJobRoutes);
app.use('/api/news', newsRoutes);
const enquiryRoutes = require('./routes/enquiry');
app.use('/api/enquiry', enquiryRoutes);
// MongoDB Connect and Server Start
mongoose.connect('mongodb://localhost:27017/recruitz', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  app.listen(5000, () => console.log('Server running on port 5000'));
}).catch(err => console.error('MongoDB Error:', err));
