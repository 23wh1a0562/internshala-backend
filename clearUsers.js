// Clear all users from database
const { MongoClient } = require('mongodb');

async function clearUsers() {
  const client = new MongoClient('mongodb://127.0.0.1:27017/internarea');
  
  try {
    await client.connect();
    const db = client.db('internarea');
    
    // Delete all users
    const result = await db.collection('users').deleteMany({});
    console.log(`Deleted ${result.deletedCount} users from database`);
    
    // Also clear any posts with default user data
    const postsResult = await db.collection('posts').deleteMany({
      $or: [
        { userName: { $exists: true } },
        { userEmail: { $exists: false } }
      ]
    });
    console.log(`Deleted ${postsResult.deletedCount} posts with default/invalid user data`);
    
    console.log('Database cleared successfully!');
  } catch (error) {
    console.error('Error clearing database:', error);
  } finally {
    await client.close();
  }
}

clearUsers();
