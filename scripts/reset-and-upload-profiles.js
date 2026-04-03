/**
 * Firebase Profile Reset & Upload Script
 * 
 * This script will:
 * 1. Delete ALL existing profiles from the 'profiles' collection
 * 2. Upload the new profiles with photos from profiles.json
 * 
 * Usage:
 * node scripts/reset-and-upload-profiles.js
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Find service account key
let serviceAccount = null;
const files = fs.readdirSync(__dirname);
for (const file of files) {
  if (file.includes('firebase-adminsdk') && file.endsWith('.json')) {
    serviceAccount = require(path.join(__dirname, file));
    console.log(`✓ Found service account key: ${file}`);
    break;
  }
}

if (!serviceAccount) {
  console.error('❌ No service account key found!');
  process.exit(1);
}

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: serviceAccount.project_id,
});

// Get Firestore with the named database
const db = admin.firestore();
db.settings({ 
  ignoreUndefinedProperties: true,
  databaseId: 'ddating',
});

async function deleteAllProfiles() {
  console.log('\n🗑️  Deleting all existing profiles...');
  
  const profilesRef = db.collection('profiles');
  const snapshot = await profilesRef.get();
  
  if (snapshot.empty) {
    console.log('  No existing profiles found.');
    return 0;
  }
  
  const batch = db.batch();
  let deleteCount = 0;
  
  snapshot.docs.forEach((doc) => {
    batch.delete(doc.ref);
    deleteCount++;
    console.log(`  - Marking for deletion: ${doc.data().name || doc.id}`);
  });
  
  await batch.commit();
  console.log(`✓ Deleted ${deleteCount} profiles.\n`);
  return deleteCount;
}

async function uploadNewProfiles() {
  console.log('📤 Uploading new profiles...');
  
  const profilesPath = path.join(__dirname, 'profiles.json');
  if (!fs.existsSync(profilesPath)) {
    console.error('❌ No profiles.json file found!');
    process.exit(1);
  }

  const rawData = fs.readFileSync(profilesPath, 'utf8');
  const { profiles } = JSON.parse(rawData);

  console.log(`📂 Found ${profiles.length} profiles to upload...`);

  let successCount = 0;
  
  for (const profile of profiles) {
    try {
      await db.collection('profiles').doc(profile.id).set({
        ...profile,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      successCount++;
      console.log(`  ✓ Uploaded: ${profile.name} (${successCount}/${profiles.length})`);
    } catch (docError) {
      console.error(`  ✗ Failed: ${profile.name}:`, docError.message);
    }
  }

  console.log(`\n✅ Successfully uploaded ${successCount}/${profiles.length} profiles!`);
  return successCount;
}

async function main() {
  console.log('='.repeat(50));
  console.log('🔄 Firebase Profile Reset & Upload Script');
  console.log('='.repeat(50));
  console.log(`🔗 Project ID: ${serviceAccount.project_id}`);
  console.log(`📦 Database: ddating`);
  
  try {
    // Step 1: Delete all existing profiles
    await deleteAllProfiles();
    
    // Step 2: Upload new profiles
    await uploadNewProfiles();
    
    console.log('\n' + '='.repeat(50));
    console.log('✅ Database reset complete!');
    console.log('='.repeat(50));
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
  
  process.exit(0);
}

main();
