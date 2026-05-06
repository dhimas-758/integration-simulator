const express = require('express');
const app = express();
const port = 5123;

// Import semua endpoint
const postingRoute = require('./posting');
//const inquiryRoute = require('./endpointInquiry');
//const statusRoute = require('./endpointStatus');

// Middleware untuk parsing JSON
app.use(express.json());

// Pasang semua router
app.use(postingRoute);
//app.use(inquiryRoute);
//app.use(statusRoute);

app.listen(port, () => {
  console.log(`Simulator listening at http://localhost:${port}`);
});
