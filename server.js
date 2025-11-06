const express = require('express');
const app = express();
const mysql = require('mysql2');
const mongoose = require('mongoose');
require('dotenv').config();

// ----- SQL CONNECTION -----
const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST || 'localhost',
  port: process.env.MYSQL_PORT ? Number(process.env.MYSQL_PORT) : 3306,
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'company_db',
});

// MySQL Connection Verification
function verifyMySQLConnection() {
  connection.connect(function (err) {
    if (err) {
      console.error('Error connecting to MySQL: ' + err.stack);
      return;
    }
    console.log('MySQL connected as id ' + connection.threadId);
  });
}

// ----- MONGOOSE CONNECTION -----
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/companyDB';
mongoose.connect(mongoUri, {
});

// ----- MONGOOSE SCHEMA / MODEL -----
const ProjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    budget: { type: Number, required: true }
  },
  { collection: 'projects' }
);

const ProjectModel = mongoose.model('Project', ProjectSchema);

// MongoDB Connection Verification
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected successfully');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

// ----- ENDPOINTS -----
app.get('/projects', async (req, res) => {
  try {
    const projects = await ProjectModel.find({}).lean();

    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).send(err?.message || 'Server error');
  }
});


app.get('/employees', function (req, res) {
  connection.query('SELECT * FROM employees', function (error, results) {
    if (error) {
      console.error(error);
      return res.status(500).send(error?.message || 'Server error');
    }
    res.json(results);
  });
});


app.listen(3000, function () {
  console.log('Server is running on port 3000!');
  verifyMySQLConnection();
});
