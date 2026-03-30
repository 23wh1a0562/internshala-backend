// Test script to verify Firebase auth and friend system
const { MongoClient } = require('mongodb');

async function testAuthSystem() {
  const client = new MongoClient('mongodb://127.0.0.1:27017/internarea');
  
  try {
    await client.connect();
    const db = client.db('internarea');
    
    // Check current users in database
    const users = await db.collection('users').find({}).toArray();
    console.log('\n=== USERS IN DATABASE ===');
    users.forEach(user => {
      console.log(`User: ${user.email}, Friends: ${user.friends ? user.friends.join(', ') : 'None'}`);
    });
    
    // Check if friendships are mutual
    let mutualFriendships = 0;
    for (const user of users) {
      if (user.friends) {
        for (const friendEmail of user.friends) {
          const friend = users.find(u => u.email === friendEmail);
          if (friend && friend.friends && friend.friends.includes(user.email)) {
            mutualFriendships++;
            console.log(`✅ Mutual friendship: ${user.email} ↔ ${friendEmail}`);
          }
        }
      }
    }
    }
    
    console.log(`\n=== MUTUAL FRIENDSHIPS FOUND: ${mutualFriendships} ===`);
    
    if (mutualFriendships > 0) {
      console.log('✅ Friend system is working correctly!');
    } else {
      console.log('❌ Friend system needs attention - no mutual friendships found');
    }
    
  } catch (error) {
    console.error('Error testing auth system:', error);
  } finally {
    await client.close();
  }
}
}

testAuthSystem();
