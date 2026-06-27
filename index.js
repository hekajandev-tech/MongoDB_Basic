const {MongoClient} = require('mongodb');

const uri = "mongodb://localhost:27017/";

const client = new MongoClient(uri);

async function run() { 
    try{
        await client.connect();
        const db = client.db('employeeDetails');
        const collection = db.collection('employee');

        //Find the first document in the collection
        const first = await collection.findOne();
        console.log(first);

    } finally {
        //close the database connection when finished or an error occurs
        await client.close();
    }
}

run()