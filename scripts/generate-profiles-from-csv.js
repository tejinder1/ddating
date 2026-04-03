const fs = require('fs');
const path = require('path');

// Paths
const csvPath = path.join(__dirname, '../components/data/dating_profiles_enriched_2026-01-17.csv');
const photosDir = path.join(__dirname, '../components/data/generated_photos');
const outputPath = path.join(__dirname, 'profiles.json');

// Parse CSV
function parseCSV(csvContent) {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  const profiles = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Handle CSV with quoted fields containing commas
    const values = [];
    let current = '';
    let inQuotes = false;
    
    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    
    const profile = {};
    headers.forEach((header, idx) => {
      profile[header] = values[idx] || '';
    });
    
    profiles.push(profile);
  }
  
  return profiles;
}

// Parse lifestyle array from string
function parseArrayField(str) {
  if (!str) return [];
  // Handle format like "['item1', 'item2']"
  try {
    const cleaned = str.replace(/'/g, '"');
    return JSON.parse(cleaned);
  } catch {
    return str.split(',').map(s => s.trim().replace(/[\[\]'"]/g, ''));
  }
}

// Parse partner location preferences
function parseLocationPref(str) {
  if (!str) return [];
  try {
    const cleaned = str.replace(/'/g, '"');
    return JSON.parse(cleaned);
  } catch {
    return [str];
  }
}

// Get photo files for a profile
function getPhotosForProfile(uniqueId) {
  const photoFolder = path.join(photosDir, uniqueId);
  
  if (!fs.existsSync(photoFolder)) {
    return null;
  }
  
  const files = fs.readdirSync(photoFolder)
    .filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg'))
    .sort();
  
  if (files.length === 0) {
    return null;
  }
  
  // Map to public paths
  return files.map(f => `/generated_photos/${uniqueId}/${f}`);
}

// Main function
function main() {
  console.log('Reading CSV file...');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  
  console.log('Parsing profiles...');
  const rawProfiles = parseCSV(csvContent);
  console.log(`Found ${rawProfiles.length} profiles in CSV`);
  
  // Get available photo folders
  const photoFolders = fs.readdirSync(photosDir)
    .filter(f => fs.statSync(path.join(photosDir, f)).isDirectory());
  console.log(`Found ${photoFolders.length} photo folders`);
  
  // Filter and transform profiles
  const profiles = [];
  
  for (const raw of rawProfiles) {
    const uniqueId = raw.unique_id;
    
    if (!photoFolders.includes(uniqueId)) {
      continue;
    }
    
    const photos = getPhotosForProfile(uniqueId);
    if (!photos || photos.length === 0) {
      continue;
    }
    
    // Transform profile data
    const profile = {
      id: uniqueId,
      name: raw.full_name,
      age: parseInt(raw.age) || 0,
      gender: raw.gender,
      location: raw.city,
      country: raw.country,
      profession: raw.profession,
      education: raw.education,
      height: parseInt(raw.height_cm) || 0,
      diet: raw.dietary_preference,
      interests: parseArrayField(raw.lifestyle),
      bio: raw.about_me.substring(0, 300) + (raw.about_me.length > 300 ? '...' : ''),
      ethnicity: raw.ethnicity,
      religion: raw.religion,
      email: raw.email,
      image: photos[0],
      images: photos,
      partnerAgeRange: raw.partner_age_range,
      partnerLocationPref: parseLocationPref(raw.partner_location_pref),
      partnerEducationPref: raw.partner_education_pref,
      partnerCoreValues: raw.partner_core_values,
      familyCurrentCity: raw.family_current_city,
      familyCurrentCountry: raw.family_current_country,
      nativeCity: raw.family_native_city,
      nativeState: raw.family_native_state,
      nativeCountry: raw.family_native_country,
      familyReligion: raw.family_religion,
      familyCommunity: raw.family_community,
      fatherName: raw.father_name,
      fatherProfession: raw.father_profession,
      motherName: raw.mother_name,
      motherProfession: raw.mother_profession,
      familyBackground: raw.family_background ? raw.family_background.substring(0, 300) + '...' : '',
      familyExpectations: raw.family_expectations ? raw.family_expectations.substring(0, 300) + '...' : '',
      createdForGender: raw.created_for_gender,
      seeking: raw.seeking
    };
    
    profiles.push(profile);
  }
  
  console.log(`\nMatched ${profiles.length} profiles with photos`);
  
  // Write output
  const output = { profiles };
  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));
  console.log(`\nWritten to ${outputPath}`);
  
  // List matched profiles
  console.log('\nMatched profiles:');
  profiles.forEach(p => {
    console.log(`  - ${p.name} (${p.id}) - ${p.images.length} photos`);
  });
}

main();
