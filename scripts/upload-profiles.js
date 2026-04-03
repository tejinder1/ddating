/**
 * Firebase Profile Upload Script
 * 
 * Usage:
 * 1. Place your service account key as 'serviceAccountKey.json' in this folder
 * 2. Create a 'profiles.json' file with your profiles data
 * 3. Run: node scripts/upload-profiles.js
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Find service account key
const possibleKeyFiles = [
  'serviceAccountKey.json',
  'service-account.json',
];

let serviceAccount = null;
for (const keyFile of possibleKeyFiles) {
  const testPath = path.join(__dirname, keyFile);
  if (fs.existsSync(testPath)) {
    serviceAccount = require(testPath);
    console.log(`✓ Found service account key: ${keyFile}`);
    break;
  }
}

// Also check for any file matching firebase admin pattern
if (!serviceAccount) {
  const files = fs.readdirSync(__dirname);
  for (const file of files) {
    if (file.includes('firebase-adminsdk') && file.endsWith('.json')) {
      serviceAccount = require(path.join(__dirname, file));
      console.log(`✓ Found service account key: ${file}`);
      break;
    }
  }
}

if (!serviceAccount) {
  console.error('❌ No service account key found!');
  console.log('Please download your service account key from Firebase Console:');
  console.log('1. Go to Firebase Console -> Project Settings -> Service Accounts');
  console.log('2. Click "Generate new private key"');
  console.log('3. Save it in the scripts/ folder');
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

async function uploadProfiles() {
  try {
    // Check for profiles file
    const profilesPath = path.join(__dirname, 'profiles.json');
    if (!fs.existsSync(profilesPath)) {
      console.error('❌ No profiles.json file found!');
      console.log('Create a profiles.json file in the scripts/ folder with format:');
      console.log(JSON.stringify({
        profiles: [{
          id: "unique_id",
          name: "Name",
          age: 25,
          gender: "Male",
          location: "City",
          country: "Country",
          profession: "Job",
          education: "Degree",
          height: 175,
          diet: "Vegetarian",
          interests: ["Interest1", "Interest2"],
          bio: "Bio text...",
          ethnicity: "Ethnicity",
          religion: "Religion",
          email: "email@example.com",
          image: "/image.jpg",
          images: ["/image1.jpg", "/image2.jpg"]
        }]
      }, null, 2));
      process.exit(1);
    }

    const rawData = fs.readFileSync(profilesPath, 'utf8');
    const { profiles } = JSON.parse(rawData);

    console.log(`📂 Found ${profiles.length} profiles to upload...`);
    console.log(`🔗 Project ID: ${serviceAccount.project_id}`);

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
    
  } catch (error) {
    console.error('❌ Error uploading profiles:', error);
    process.exit(1);
  }
}

uploadProfiles();
