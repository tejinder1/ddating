const fs = require('fs');
const path = require('path');

// Paths
const csvPath = path.join(__dirname, '..', 'components', 'data', 'dating_profiles_enriched_2026-01-17.csv');
const photosPath = path.join(__dirname, '..', 'public', 'generated_photos');
const outputPath = path.join(__dirname, 'profiles.json');

// Parse CSV handling multiline quoted fields
function parseCSV(content) {
    const records = [];
    let current = '';
    let inQuotes = false;
    const lines = [];
    
    // Build logical lines (handling multiline quoted fields)
    for (let i = 0; i < content.length; i++) {
        const char = content[i];
        
        if (char === '"') {
            if (inQuotes && content[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
            current += char;
        } else if (char === '\n' && !inQuotes) {
            if (current.trim()) {
                lines.push(current);
            }
            current = '';
        } else if (char === '\r' && !inQuotes) {
            // Skip carriage return
        } else {
            current += char;
        }
    }
    if (current.trim()) {
        lines.push(current);
    }
    
    if (lines.length === 0) return [];
    
    const headers = parseCSVLine(lines[0]);
    
    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        if (values.length < headers.length) continue;
        
        const profile = {};
        headers.forEach((header, index) => {
            profile[header.trim()] = values[index] || '';
        });
        records.push(profile);
    }
    
    return records;
}

// Parse a single CSV line handling quoted fields
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current);
    
    return result;
}

// Parse Python-style array strings like "['item1', 'item2']"
function parseArrayString(str) {
    if (!str || str === '') return [];
    
    // Try to parse as JSON-like array first
    try {
        // Convert Python-style to JSON-style
        const jsonStr = str.replace(/'/g, '"');
        return JSON.parse(jsonStr);
    } catch {
        // Fallback: extract items manually
        const match = str.match(/\[([^\]]*)\]/);
        if (match) {
            return match[1]
                .split(',')
                .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
                .filter(s => s.length > 0);
        }
        return [str];
    }
}

// Truncate text to specified length
function truncate(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength);
}

// Main function
async function main() {
    console.log('=== Profile Matcher JSON Generator ===\n');
    
    // Read CSV
    console.log('Reading CSV file...');
    const csvContent = fs.readFileSync(csvPath, 'utf-8');
    const csvProfiles = parseCSV(csvContent);
    console.log(`CSV profiles found: ${csvProfiles.length}`);
    
    // List photo folders
    console.log('\nListing photo folders...');
    const photoFolders = fs.readdirSync(photosPath).filter(f => {
        const fullPath = path.join(photosPath, f);
        return fs.statSync(fullPath).isDirectory();
    });
    console.log(`Photo folders found: ${photoFolders.length}`);
    
    // Create a set for quick lookup
    const folderSet = new Set(photoFolders);
    
    // Match profiles to folders
    console.log('\nMatching profiles to photo folders...');
    const matchedProfiles = [];
    const matchedNames = [];
    
    for (const csvProfile of csvProfiles) {
        const uniqueId = csvProfile.unique_id;
        
        if (folderSet.has(uniqueId)) {
            // Get actual image files from folder
            const folderPath = path.join(photosPath, uniqueId);
            const imageFiles = fs.readdirSync(folderPath)
                .filter(f => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg'))
                .map(f => `/generated_photos/${uniqueId}/${f}`);
            
            // Build the profile object with specified structure
            const profile = {
                id: uniqueId,
                name: csvProfile.full_name || '',
                age: parseInt(csvProfile.age) || 0,
                gender: csvProfile.gender || '',
                location: csvProfile.city || '',
                country: csvProfile.country || '',
                profession: csvProfile.profession || '',
                education: csvProfile.education || '',
                height: parseInt(csvProfile.height_cm) || 0,
                diet: csvProfile.dietary_preference || '',
                interests: parseArrayString(csvProfile.lifestyle),
                bio: truncate(csvProfile.about_me, 300),
                ethnicity: csvProfile.ethnicity || '',
                religion: csvProfile.religion || '',
                email: csvProfile.email || '',
                image: imageFiles.length > 0 ? imageFiles[0] : `/generated_photos/${uniqueId}/base_1.png`,
                images: imageFiles,
                partnerAgeRange: csvProfile.partner_age_range || '',
                partnerLocationPref: parseArrayString(csvProfile.partner_location_pref),
                partnerEducationPref: csvProfile.partner_education_pref || '',
                partnerCoreValues: csvProfile.partner_core_values || '',
                familyCurrentCity: csvProfile.family_current_city || '',
                familyCurrentCountry: csvProfile.family_current_country || '',
                nativeCity: csvProfile.family_native_city || '',
                nativeState: csvProfile.family_native_state || '',
                nativeCountry: csvProfile.family_native_country || '',
                familyReligion: csvProfile.family_religion || '',
                familyCommunity: csvProfile.family_community || '',
                fatherName: csvProfile.father_name || '',
                fatherProfession: csvProfile.father_profession || '',
                motherName: csvProfile.mother_name || '',
                motherProfession: csvProfile.mother_profession || '',
                familyBackground: truncate(csvProfile.family_background, 300),
                familyExpectations: truncate(csvProfile.family_expectations, 300),
                createdForGender: csvProfile.created_for_gender || '',
                seeking: csvProfile.seeking || ''
            };
            
            matchedProfiles.push(profile);
            matchedNames.push(csvProfile.full_name);
        }
    }
    
    console.log(`Matched profiles: ${matchedProfiles.length}`);
    
    // Write JSON output
    console.log('\nWriting profiles.json...');
    const output = { profiles: matchedProfiles };
    fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), 'utf-8');
    console.log(`Output written to: ${outputPath}`);
    
    // Statistics
    console.log('\n=== STATISTICS ===');
    console.log(`Total CSV profiles: ${csvProfiles.length}`);
    console.log(`Total photo folders: ${photoFolders.length}`);
    console.log(`Matched profiles: ${matchedProfiles.length}`);
    
    console.log('\n=== MATCHED PROFILE NAMES ===');
    matchedNames.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
}

main().catch(console.error);
