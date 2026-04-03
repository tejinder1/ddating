export interface Profile {
  id: string
  name: string
  age: number
  gender: "Male" | "Female"
  location: string
  country: string
  profession: string
  education: string
  height: number
  diet: string
  interests: string[]
  bio: string
  ethnicity: string
  religion: string
  email: string
  image: string
  images: string[]
  // Partner preferences
  partnerAgeRange?: string
  partnerLocationPref?: string[]
  partnerEducationPref?: string
  partnerCoreValues?: string
  // Family & Heritage info
  familyCurrentCity?: string
  familyCurrentCountry?: string
  nativeCity?: string
  nativeState?: string
  nativeCountry?: string
  familyReligion?: string
  familyCommunity?: string
  // Family members
  fatherName?: string
  fatherProfession?: string
  motherName?: string
  motherProfession?: string
  // Detailed family info
  familyBackground?: string
  familyExpectations?: string
  // Profile type
  createdForGender?: string
  seeking?: string
}

// Profiles with generated photos from CSV data - enriched with full family details
export const profiles: Profile[] = [
  {
    id: "e3de72d6-766b-46ca-b41b-23b7a03a044d",
    name: "Arjun Singh",
    age: 43,
    gender: "Male",
    location: "Vienna",
    country: "Austria",
    profession: "Software Engineer",
    education: "Bachelor of Science (B.Sc.) in Informatics",
    height: 176,
    diet: "Strictly Vegetarian",
    interests: ["Fitness enthusiast", "Environmentally conscious", "Outdoor enthusiast", "City explorer"],
    bio: "A software engineer by trade, I'm rooted in my Punjabi heritage and Sikh values, which guide my life. Living in the vibrant city of Vienna, I balance a demanding career with my love for the outdoors – whether it's hiking in the Alps, cycling along the Danube, or simply exploring new city nooks. I'm a fitness enthusiast and an advocate for sustainable living, enjoying a strictly vegetarian diet. I believe in continuous learning, kind hearts, and the joy of simple pleasures.",
    ethnicity: "Punjabi",
    religion: "Sikhism",
    email: "arjunsingh@yahoo.com",
    image: "/generated_photos/e3de72d6-766b-46ca-b41b-23b7a03a044d/main_profile.jpg",
    images: [
      "/generated_photos/e3de72d6-766b-46ca-b41b-23b7a03a044d/main_profile.jpg",
      "/generated_photos/e3de72d6-766b-46ca-b41b-23b7a03a044d/photo_1.jpg",
      "/generated_photos/e3de72d6-766b-46ca-b41b-23b7a03a044d/photo_2.jpg",
      "/generated_photos/e3de72d6-766b-46ca-b41b-23b7a03a044d/photo_3.jpg"
    ],
    partnerAgeRange: "35-45",
    partnerLocationPref: ["Austria", "Switzerland"],
    partnerEducationPref: "Bachelor's or higher",
    partnerCoreValues: "Child friendly, financially stable, emotionally mature",
    familyCurrentCity: "Vienna",
    familyCurrentCountry: "Austria",
    nativeCity: "Amritsar",
    nativeState: "Punjab",
    nativeCountry: "India",
    familyReligion: "Sikhism",
    familyCommunity: "Punjabi Sikhism",
    fatherName: "Gurcharan Singh",
    fatherProfession: "Retired Agricultural Officer",
    motherName: "Sukhwinder Kaur",
    motherProfession: "Home-based Tailor and Seamstress",
    familyBackground: "The Singh family, deeply rooted in the rich soil and spiritual heritage of Amritsar, Punjab, carries with them the essence of Sikhism wherever they go, even to the beautiful city of Vienna. Gurcharan Singh, a retired Agricultural Officer, embodies the values of hard work, discipline, and a profound respect for nature and honest living (Kirat Karni). Sukhwinder Kaur, his beloved wife, is the heart of their home, a talented home-based tailor and seamstress whose skillful hands not only create beautiful garments but also weave together the fabric of their family life with love, warmth, and resilience. Their home is a sanctuary of 'seva' (selfless service) and 'simran' (remembrance of God). Hospitality is not just a tradition but a way of life, with guests always welcomed with open arms and a spread of delicious Punjabi food.",
    familyExpectations: "For their son Arjun, the Singh family envisions a life partner who is not just a wife but a cherished daughter (bahu) and an integral part of their family. They seek a bride who deeply respects and preferably shares their Sikh faith. Culturally, they long for a young woman who embodies warmth, humility, and good manners. Respect for elders is paramount. Academically, they value education and would be proud of a daughter-in-law who is educated, intelligent, and perhaps career-oriented. Ultimately, they wish for a kind-hearted, intelligent, and family-oriented woman.",
    createdForGender: "Male",
    seeking: "daughter-in-law"
  },
  {
    id: "9c4165be-eebe-459b-a29f-4436457e57e2",
    name: "Jasmine Kaur",
    age: 37,
    gender: "Female",
    location: "Dresden",
    country: "Germany",
    profession: "Doctor",
    education: "Master of Science (M.Sc.) in Mechanical Engineering",
    height: 158,
    diet: "Non-Vegetarian",
    interests: ["Art lover", "Loves traveling", "Movie buff", "City explorer", "Sports fan"],
    bio: "A passionate Senior Research Engineer based in the beautiful city of Dresden, I hold a PhD in Mechanical Engineering and find joy in innovation. Beyond my professional life, I'm an avid art lover, always seeking out new exhibitions and exploring the city's cultural gems. Traveling fuels my soul, and I cherish discovering new places and experiences. When I'm not on an adventure or immersed in a good book, you'll find me catching a thought-provoking movie or cheering on my favorite sports teams. I value kindness, intellectual curiosity, and a hearty laugh, and I am rooted in my Sikh heritage while embracing modern values.",
    ethnicity: "Punjabi",
    religion: "Sikhism",
    email: "jasminekaur@yahoo.com",
    image: "/generated_photos/9c4165be-eebe-459b-a29f-4436457e57e2/main_profile.jpg",
    images: [
      "/generated_photos/9c4165be-eebe-459b-a29f-4436457e57e2/main_profile.jpg",
      "/generated_photos/9c4165be-eebe-459b-a29f-4436457e57e2/photo_1.jpg",
      "/generated_photos/9c4165be-eebe-459b-a29f-4436457e57e2/photo_2.jpg",
      "/generated_photos/9c4165be-eebe-459b-a29f-4436457e57e2/photo_3.jpg"
    ],
    partnerAgeRange: "29-45",
    partnerLocationPref: ["Germany"],
    partnerEducationPref: "Master's or higher",
    partnerCoreValues: "Traditional values, modern outlook",
    familyCurrentCity: "Dresden",
    familyCurrentCountry: "Germany",
    nativeCity: "Rawalpindi",
    nativeState: "Punjab",
    nativeCountry: "Pakistan",
    familyReligion: "Sikhism",
    familyCommunity: "Punjabi Sikhism",
    fatherName: "Gurcharan Singh",
    fatherProfession: "Retired School Principal",
    motherName: "Sukhwinder Kaur",
    motherProfession: "Homemaker and Langar Sevadar",
    familyBackground: "The Kaur-Singh family, rooted deeply in the rich soil of Rawalpindi, Punjab (pre-partition Pakistan), carries forward a profound heritage of Sikhism and Punjabi culture. Though now residing in Dresden, Germany, their hearts beat with the rhythm of their ancestral land and the timeless teachings of the Guru Granth Sahib. Gurcharan Singh, a retired school principal, instilled in his children the paramount importance of education, discipline, and honest living (Kirat Karni). Sukhwinder Kaur, a devoted homemaker and active Langar Sevadar, is the family's spiritual anchor. She embodies selfless service (Seva), compassion (Daya), and the warmth of Punjabi hospitality.",
    familyExpectations: "For their beloved daughter Jasmine, the Kaur-Singh family seeks a son-in-law who is not just a partner but a true complement to their deeply cherished values. Foremost, he must be a devout and practicing Sikh, understanding and respecting the tenets of the faith. Education and professional achievement are highly valued. Character is paramount: he must possess integrity, honesty, and a kind, compassionate heart. He should be family-oriented, cherishing familial bonds, respecting his in-laws, and supportive of Jasmine's career and personal aspirations.",
    createdForGender: "Female",
    seeking: "son-in-law"
  },
  {
    id: "57e547ff-512b-400f-9130-82b6898dae05",
    name: "Harmanjeet Dhillon",
    age: 22,
    gender: "Male",
    location: "Frankfurt",
    country: "Germany",
    profession: "Nurse",
    education: "Doktor der Naturwissenschaften (Dr. rer. nat.) in Physics",
    height: 169,
    diet: "Vegetarian",
    interests: ["Cycling enthusiast", "Beach lover", "Movie buff", "Board game enthusiast"],
    bio: "A curious mind with a unique journey – I hold a PhD in Physics but found my calling in nursing, driven by a desire to help others directly. Based in vibrant Frankfurt, I balance my demanding but rewarding work with exploring new places on my bike, losing myself in a good movie, or strategizing over board games with friends. I'm a proud Punjabi who cherishes cultural roots and values, always up for meaningful conversations. Looking for someone who shares a love for life's simpler joys and deeper connections.",
    ethnicity: "Punjabi",
    religion: "Hinduism",
    email: "harmanjeetdhillon@yahoo.com",
    image: "/generated_photos/57e547ff-512b-400f-9130-82b6898dae05/main_profile.jpg",
    images: [
      "/generated_photos/57e547ff-512b-400f-9130-82b6898dae05/main_profile.jpg",
      "/generated_photos/57e547ff-512b-400f-9130-82b6898dae05/photo_1.jpg",
      "/generated_photos/57e547ff-512b-400f-9130-82b6898dae05/photo_2.jpg",
      "/generated_photos/57e547ff-512b-400f-9130-82b6898dae05/photo_3.jpg"
    ],
    partnerAgeRange: "21-26",
    partnerLocationPref: ["Germany"],
    partnerEducationPref: "Bachelor's or higher",
    partnerCoreValues: "Family-oriented, honest, ambitious",
    familyCurrentCity: "Frankfurt",
    familyCurrentCountry: "Germany",
    nativeCity: "Lahore",
    nativeState: "Punjab",
    nativeCountry: "Pakistan",
    familyReligion: "Hinduism",
    familyCommunity: "Punjabi Hinduism",
    fatherName: "Harish Khanna",
    fatherProfession: "Senior Civil Engineer (Government Department)",
    motherName: "Suman Arora",
    motherProfession: "Owner, Boutique Store",
    familyBackground: "The Dhillon-Khanna-Arora family hails from the vibrant, culturally rich heartland of Lahore, Punjab, Pakistan, a heritage they carry proudly despite their current home in bustling Frankfurt, Germany. At the core of their being lies a profound respect for 'Dharma' – righteousness, duty, and ethical living. Education is not merely a means to an end but a lifelong pursuit. Family ('Parivaar') is their universe – a tightly-knit unit where love, respect for elders, and mutual support are paramount. Their Hindu faith guides their moral compass, inspiring daily prayers (puja), celebration of festivals like Diwali, Holi, Navratri, and Lohri with fervent joy.",
    familyExpectations: "The family is seeking a 'Bahu' (daughter-in-law) who will not just be Harmanjeet's life partner but a beloved addition to their family. They seek a young woman who is respectful and loving, capable of integrating into the family with warmth and affection. Given Harmanjeet's impressive academic and professional background, they highly value education and intellectual curiosity. A family-oriented nature is crucial. Cultural awareness and adaptability are key – an appreciation for the rich Punjabi heritage is highly desirable.",
    createdForGender: "Male",
    seeking: "daughter-in-law"
  },
  {
    id: "35fe70fb-779d-4f28-ac4e-c100a2bebe0d",
    name: "Simranpreet Brar",
    age: 40,
    gender: "Female",
    location: "Chemnitz",
    country: "Germany",
    profession: "Restaurant Owner",
    education: "Master of Business Administration (MBA)",
    height: 177,
    diet: "Strictly Vegetarian",
    interests: ["Beach lover", "Minimalist", "Language learner", "Culinary explorer"],
    bio: "A passionate entrepreneur and a culinary enthusiast, I've built my dream in Chemnitz by opening my own restaurant, a vibrant space where I share my love for food and culture. Away from the hustle, I find joy in exploring new languages, embracing a minimalist lifestyle, and chasing sunsets on a quiet beach. My Punjabi roots and Islamic faith guide my values, fostering a deep appreciation for community, integrity, and warmth. I'm always eager for new experiences, whether it's discovering a hidden gem in a new city or perfecting a new recipe. Looking for a partner who shares a zest for life, meaningful conversations, and perhaps a shared culinary adventure.",
    ethnicity: "Punjabi",
    religion: "Islam",
    email: "simranpreet.brar@gmail.com",
    image: "/generated_photos/35fe70fb-779d-4f28-ac4e-c100a2bebe0d/main_profile.jpg",
    images: [
      "/generated_photos/35fe70fb-779d-4f28-ac4e-c100a2bebe0d/main_profile.jpg",
      "/generated_photos/35fe70fb-779d-4f28-ac4e-c100a2bebe0d/photo_1.jpg",
      "/generated_photos/35fe70fb-779d-4f28-ac4e-c100a2bebe0d/photo_2.jpg",
      "/generated_photos/35fe70fb-779d-4f28-ac4e-c100a2bebe0d/photo_3.jpg"
    ],
    partnerAgeRange: "32-45",
    partnerLocationPref: ["Germany", "Austria", "Switzerland"],
    partnerEducationPref: "Master's or higher",
    partnerCoreValues: "Adventure-loving, loyal, supportive",
    familyCurrentCity: "Chemnitz",
    familyCurrentCountry: "Germany",
    nativeCity: "Rawalpindi",
    nativeState: "Punjab",
    nativeCountry: "Pakistan",
    familyReligion: "Islam",
    familyCommunity: "Punjabi Islam",
    fatherName: "Ghulam Mustafa Malik",
    fatherProfession: "Retired Zameendar (Landowner)",
    motherName: "Fatima Bibi",
    motherProfession: "Homemaker and Quranic Instructor",
    familyBackground: "The Malik family, originating from the esteemed Zameendar lineage of Rawalpindi, Punjab, Pakistan, carries a rich tapestry of heritage and values. Ghulam Mustafa Malik, a retired Zameendar, embodies the traditional dignity and community respect associated with land-owning families. Fatima Bibi, a devout homemaker and revered Quranic instructor, instills profound Islamic values, nurturing a home steeped in faith, moral rectitude, and the teachings of the Holy Quran. Their core values are deeply rooted in their Punjabi-Islamic identity. Islam is not merely a religion but a way of life.",
    familyExpectations: "For their beloved daughter Simranpreet, the Malik family seeks a son-in-law who can complement her strengths and uphold the cherished values of their Punjabi-Islamic heritage. First and foremost, he must be a practicing Muslim with a strong understanding and respect for Islamic tenets. Coming from a reputable and well-respected family is important. He should be well-educated, professionally established, and financially secure. He must be supportive and proud of Simranpreet's professional achievements and independence.",
    createdForGender: "Female",
    seeking: "son-in-law"
  },
  {
    id: "48f57f5d-0c19-4378-b1d9-8788f2eb32bf",
    name: "Gurpreet Gill",
    age: 41,
    gender: "Male",
    location: "Dortmund",
    country: "Germany",
    profession: "IT Consultant",
    education: "Staatsexamen in Medicine",
    height: 167,
    diet: "Non-Vegetarian",
    interests: ["Science lover", "Fitness enthusiast", "Gardening lover", "Outdoor enthusiast"],
    bio: "A unique blend of logic and empathy, I transitioned from medicine (Staatsexamen in Medicine) to a dynamic career as an IT Consultant, where I thrive on problem-solving. My days are filled with code and projects, but my evenings often find me unwinding in my garden, exploring new hiking trails, or diving into a science documentary. I'm a fitness enthusiast who believes in a balanced life and continuous learning. Seeking a partner who appreciates intellectual curiosity, shared laughter, and is ready for genuine connection.",
    ethnicity: "Punjabi",
    religion: "Islam",
    email: "gurpreet.gill@gmail.com",
    image: "/generated_photos/48f57f5d-0c19-4378-b1d9-8788f2eb32bf/main_profile.jpg",
    images: [
      "/generated_photos/48f57f5d-0c19-4378-b1d9-8788f2eb32bf/main_profile.jpg",
      "/generated_photos/48f57f5d-0c19-4378-b1d9-8788f2eb32bf/photo_1.jpg",
      "/generated_photos/48f57f5d-0c19-4378-b1d9-8788f2eb32bf/photo_2.jpg",
      "/generated_photos/48f57f5d-0c19-4378-b1d9-8788f2eb32bf/photo_3.jpg"
    ],
    partnerAgeRange: "33-45",
    partnerLocationPref: ["Germany", "Switzerland"],
    partnerEducationPref: "Bachelor's or higher",
    partnerCoreValues: "Respectful, career-driven, fun-loving",
    familyCurrentCity: "Dortmund",
    familyCurrentCountry: "Germany",
    nativeCity: "Lahore",
    nativeState: "Punjab",
    nativeCountry: "Pakistan",
    familyReligion: "Islam",
    familyCommunity: "Punjabi Islam",
    fatherName: "Muhammad Sarfraz Malik",
    fatherProfession: "Retired Bank Manager",
    motherName: "Shaheen Fatima Malik",
    motherProfession: "Retired School Teacher",
    familyBackground: "The Malik family, originally hailing from the vibrant cultural heartland of Lahore, Punjab, Pakistan, carries a rich tapestry of Islamic faith and deeply ingrained Punjabi traditions. Despite their current residence in Dortmund, Germany, their roots in Lahore remain a profound source of identity and pride. Their core values are anchored in the principles of Islam: a devout belief in Allah, regular prayers (Salah), fasting during Ramadan, charitable giving (Zakat), and a strong moral compass rooted in the Quran and Sunnah. They cherish family gatherings, where Punjabi language, traditional cuisine, folk music, and storytelling take center stage.",
    familyExpectations: "For Gurpreet's future wife, the Malik family seeks a young woman who embodies a harmonious blend of traditional values and modern understanding. Foremost, she must be a practicing Muslimah, with a clear understanding and commitment to Islamic principles. Culturally, they hope for someone who respects and appreciates Punjabi traditions. Education and intellect are highly regarded. Beyond accomplishments, they seek a kind-hearted, modest, patient, and warm-natured individual who will bring 'barkat' (blessings) into their home.",
    createdForGender: "Male",
    seeking: "daughter-in-law"
  },
  {
    id: "696abf6d-fa80-4bfa-a588-9a7adfa726a5",
    name: "Amritpal Sidhu",
    age: 39,
    gender: "Female",
    location: "Nuremberg",
    country: "Germany",
    profession: "Logistics Manager",
    education: "Bachelor of Arts (B.A.) in German Studies",
    height: 177,
    diet: "Vegetarian",
    interests: ["Culinary explorer", "Wine enthusiast", "Coffee connoisseur"],
    bio: "As a Logistics Manager, I thrive on efficiency and problem-solving, but outside of work, I'm all about exploring the finer things in life. Having studied German, I've truly embraced my life in Nuremberg, enjoying its rich history and vibrant culture. My passions include discovering new culinary delights, whether it's a hidden gem restaurant or experimenting in my own kitchen, paired with a good glass of wine or a perfectly brewed coffee. I'm a big believer in experiencing new places and cultures. Looking for someone with a similar zest for life, good humor, and a warm heart.",
    ethnicity: "Punjabi",
    religion: "Hinduism",
    email: "amritpal.sidhu@gmail.com",
    image: "/generated_photos/696abf6d-fa80-4bfa-a588-9a7adfa726a5/main_profile.jpg",
    images: [
      "/generated_photos/696abf6d-fa80-4bfa-a588-9a7adfa726a5/main_profile.jpg",
      "/generated_photos/696abf6d-fa80-4bfa-a588-9a7adfa726a5/photo_1.jpg",
      "/generated_photos/696abf6d-fa80-4bfa-a588-9a7adfa726a5/photo_2.jpg",
      "/generated_photos/696abf6d-fa80-4bfa-a588-9a7adfa726a5/photo_3.jpg"
    ],
    partnerAgeRange: "31-45",
    partnerLocationPref: ["Germany", "Switzerland"],
    partnerEducationPref: "Bachelor's or higher",
    partnerCoreValues: "Socially active, environmentally conscious, culturally aware",
    familyCurrentCity: "Nuremberg",
    familyCurrentCountry: "Germany",
    nativeCity: "Ludhiana",
    nativeState: "Punjab",
    nativeCountry: "India",
    familyReligion: "Hinduism",
    familyCommunity: "Punjabi Hinduism",
    fatherName: "Sukhdev Sharma",
    fatherProfession: "Retired Proprietor (General Store)",
    motherName: "Nirmala Sharma",
    motherProfession: "Retired School Teacher",
    familyBackground: "The Sharma family, originally hailing from the vibrant and industrious city of Ludhiana, Punjab, embodies a rich tapestry of Punjabi culture and devout Hindu values. At its heart, the family is built on pillars of unwavering faith, mutual respect, profound familial bonds, and the pursuit of knowledge. Sukhdev Sharma, the patriarch, through his proprietorship of a successful general store, instilled a strong work ethic, business acumen, and a deep understanding of community service. Nirmala Sharma, a respected retired school teacher, championed education as the ultimate enabler, fostering a love for learning and intellectual curiosity.",
    familyExpectations: "For their beloved daughter Amritpal, the Sharmas seek a life partner who will not only cherish her but also seamlessly integrate into their close-knit family. Foremost, they seek a young man who is kind, respectful, and possesses strong moral character ('sanskaari'). Respect for elders is paramount. They envision a son-in-law who is well-educated and intellectually compatible with Amritpal. Culturally, they hope for a partner who appreciates and respects their Punjabi and Hindu heritage. He should be supportive of Amritpal's career and her independence.",
    createdForGender: "Female",
    seeking: "son-in-law"
  },
  {
    id: "01175c35-394b-41b1-a7d6-f72108e3cdab",
    name: "Karanvir Sandhu",
    age: 29,
    gender: "Male",
    location: "Cologne",
    country: "Germany",
    profession: "Financial Analyst",
    education: "Diplom-Ingenieur (Dipl.-Ing.) in Electrical Engineering",
    height: 178,
    diet: "Strictly Vegetarian",
    interests: ["Fitness enthusiast", "Beach lover"],
    bio: "Originally from Punjab, I've found my stride as a Financial Analyst in vibrant Cologne. My Dipl.-Ing. in Electrical Engineering fuels my analytical mind, but outside work, I'm a dedicated fitness enthusiast and a true beach lover – always dreaming of the next sunny escape. I'm a strict vegetarian and believe in living a balanced, active life. Looking for someone to share new experiences, good food, and maybe even a sunset on a sandy shore.",
    ethnicity: "Punjabi",
    religion: "Hinduism",
    email: "karanvir.sandhu@gmail.com",
    image: "/generated_photos/01175c35-394b-41b1-a7d6-f72108e3cdab/main_profile.jpg",
    images: [
      "/generated_photos/01175c35-394b-41b1-a7d6-f72108e3cdab/main_profile.jpg",
      "/generated_photos/01175c35-394b-41b1-a7d6-f72108e3cdab/photo_1.jpg",
      "/generated_photos/01175c35-394b-41b1-a7d6-f72108e3cdab/photo_2.jpg",
      "/generated_photos/01175c35-394b-41b1-a7d6-f72108e3cdab/photo_3.jpg"
    ],
    partnerAgeRange: "21-33",
    partnerLocationPref: ["Germany"],
    partnerEducationPref: "Bachelor's or higher",
    partnerCoreValues: "Adventure-loving, loyal, supportive",
    familyCurrentCity: "Cologne",
    familyCurrentCountry: "Germany",
    nativeCity: "Patiala",
    nativeState: "Punjab",
    nativeCountry: "India",
    familyReligion: "Hinduism",
    familyCommunity: "Punjabi Hinduism",
    fatherName: "Rajinder Kumar Sharma",
    fatherProfession: "Owner of a Textile Wholesaler Business",
    motherName: "Saroj Rani Sharma",
    motherProfession: "Private Tutor (Mathematics)",
    familyBackground: "The Sharma-Sandhu family is a vibrant and deeply rooted Punjabi Hindu family, currently thriving in Cologne, Germany, while holding strong to their ancestral ties in Patiala, Punjab, India. At its heart, the family embodies a powerful blend of traditional Indian values and a progressive outlook shaped by their life in Europe. Education is paramount. Saroj Rani, a dedicated Mathematics tutor, instilled a love for learning in Karanvir. Rajinder Kumar, with his successful textile wholesale business, exemplifies the Punjabi spirit of hard work, entrepreneurship, and financial prudence. 'Izzat' (family honor) is a cornerstone.",
    familyExpectations: "The Sharma-Sandhu family is seeking a daughter-in-law who will not only be a loving partner for Karanvir but also a cherished and integral member of their close-knit family. Foremost, they seek a girl who is respectful towards elders and carries a warm, loving disposition. Given the family's emphasis on education and Karanvir's strong academic background, they hope for a daughter-in-law who is educated and intellectually curious. They would love her to participate in family rituals and festivals. They deeply value strong family bonds and expect her to be family-oriented.",
    createdForGender: "Male",
    seeking: "daughter-in-law"
  },
  {
    id: "0f67abd0-94b1-476b-87c6-9435eaec1a42",
    name: "Harleen Bajwa",
    age: 34,
    gender: "Female",
    location: "Wuppertal",
    country: "Germany",
    profession: "University Researcher",
    education: "Master of Laws (LL.M.) in European Law",
    height: 158,
    diet: "Non-Vegetarian",
    interests: ["Minimalist", "Photography lover", "Fashion conscious", "Volunteering enthusiast"],
    bio: "As a University Researcher, my days are filled with European law and academic pursuits, but my heart beats for so much more. Living in Wuppertal, I appreciate the blend of nature and city life, often finding myself with my camera capturing fleeting moments. I'm a firm believer in conscious living, from my minimalist approach to my love for fashion and giving back through volunteering. Weekends are for exploring new places, perfecting a new dish, or diving into a good book. I'm looking for someone who appreciates intellect, a vibrant life, and a compassionate heart.",
    ethnicity: "Punjabi",
    religion: "Sikhism",
    email: "harleen_bajwa@outlook.com",
    image: "/generated_photos/0f67abd0-94b1-476b-87c6-9435eaec1a42/main_profile.jpg",
    images: [
      "/generated_photos/0f67abd0-94b1-476b-87c6-9435eaec1a42/main_profile.jpg",
      "/generated_photos/0f67abd0-94b1-476b-87c6-9435eaec1a42/photo_1.jpg",
      "/generated_photos/0f67abd0-94b1-476b-87c6-9435eaec1a42/photo_2.jpg",
      "/generated_photos/0f67abd0-94b1-476b-87c6-9435eaec1a42/photo_3.jpg"
    ],
    partnerAgeRange: "26-44",
    partnerLocationPref: ["Germany", "Austria"],
    partnerEducationPref: "Master's or higher",
    partnerCoreValues: "Culturally aware, open-minded, communicative",
    familyCurrentCity: "Wuppertal",
    familyCurrentCountry: "Germany",
    nativeCity: "Lahore",
    nativeState: "Punjab",
    nativeCountry: "Pakistan",
    familyReligion: "Sikhism",
    familyCommunity: "Punjabi Sikhism",
    fatherName: "Jagjit Singh",
    fatherProfession: "Owner, Agricultural Equipment Dealership",
    motherName: "Gurjeet Kaur",
    motherProfession: "Boutique Owner",
    familyBackground: "The Bajwa family carries a rich tapestry of Punjabi Sikh heritage, woven with threads of resilience, deep-rooted values, and a vibrant spirit. Originally hailing from the historic city of Lahore, Punjab, Pakistan, their journey reflects a strong connection to their ancestral land and the enduring strength of their faith. At their core, the Bajwas are guided by the tenets of Sikhism: 'Kirat Karni' (honest labor), 'Naam Japna' (meditation on God's name), 'Vand Chakna' (sharing one's earnings), and 'Seva' (selfless service). Jagjit Singh, a man of integrity and foresight, built his successful agricultural equipment dealership through sheer hard work. Gurjeet Kaur nurtures her boutique, bringing creativity and grace into her business.",
    familyExpectations: "The Bajwa family seeks a son-in-law for their cherished daughter Harleen who not only matches her intellectual prowess and kind spirit but also genuinely understands and values the rich tapestry of their Punjabi Sikh heritage. Foremost, he should be a man of integrity, respect, and compassion. A fundamental respect for Sikh principles, traditions, and the Gurus is essential. Education and ambition are highly valued. Family bonds are sacred. The ideal son-in-law would embrace the Bajwa family with warmth. They envision a partner who is mature, responsible, and possesses a kind heart.",
    createdForGender: "Female",
    seeking: "son-in-law"
  }
]
