const { MongoClient } = require('mongodb');

// Try with IP if you have it, or use the domain
const uri = "mongodb://DARSHANSS133:DARSHANSS%40133@cluster0.gat2mrx.mongodb.net:27017/ai-gate-coach?ssl=true&retryWrites=true&w=majority&appName=Cluster0";

async function test() {
    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 30000,
        socketTimeoutMS: 30000,
        connectTimeoutMS: 30000
    });
    
    try {
        console.log('Connecting...');
        await client.connect();
        console.log('✅ Connected successfully!');
        const db = client.db('ai-gate-coach');
        const result = await db.command({ ping: 1 });
        console.log('Ping result:', result);
    } catch (err) {
        console.error('❌ Error:', err.message);
        console.error('Full error:', err);
    } finally {
        await client.close();
    }
}

test();