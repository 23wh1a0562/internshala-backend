// Clear only default/test users, keep real users
const { MongoClient } = require('mongodb');

async function clearDefaultUsers() {
  const client = new MongoClient('mongodb://127.0.0.1:27017/internarea');
  
  try {
    await client.connect();
    const db = client.db('internarea');
    
    // Only delete users with default/test names
    const defaultNames = ['John Doe', 'Alice Johnson', 'Test User', 'Admin', 'Default User'];
    
    const result = await db.collection('users').deleteMany({
      userName: { $in: defaultNames }
    });
    
    console.log(`Deleted ${result.deletedCount} default/test users from database`);
    console.log('Kept real users with legitimate names');
    
    // Also clear posts with default user data
    const postsResult = await db.collection('posts').deleteMany({
      $or: [
        { userName: { $in: defaultNames } },
        { userEmail: { $exists: false } }
      ]
    });
    console.log(`Deleted ${postsResult.deletedCount} posts with default user data`);
    
    console.log('Default users cleared successfully!');
  } catch (error) {
    console.error('Error clearing default users:', error);
  } finally {
    await client.close();
  }
}

clearDefaultUsers();
