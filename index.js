const express = require('express');
const dotenv=require('dotenv')
dotenv.config();
const app = express();
const port=process.env.port
app.use(express.json())
app.get('/api/text', (req, res) => {
 res.json({"message":"api is working","app":"student api"})
});

app.listen(port, () => {
  console.log('Server running on port 3000');
});

