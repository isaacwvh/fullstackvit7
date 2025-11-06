const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/companyDB';

(async () => {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(); 
    const projects = db.collection('projects');

    await projects.deleteMany({});

    await projects.insertMany([
      { name: 'Project A', budget: 50000 },
      { name: 'Project B', budget: 30000 },
      { name: 'Project C', budget: 20000 }
    ]);

    console.log('MongoDB projects seeded.');
  } catch (err) {
    console.error(err);
    process.exit(1);
  } finally {
    await client.close();
  }
})();
