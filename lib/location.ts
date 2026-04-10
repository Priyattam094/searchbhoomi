// All states / UTs of India with their major cities.
// Cities are sorted alphabetically within each state.
// Localities are only provided for cities SearchBhoomi actively targets.

export interface StateOption {
  state: string;
  cities: string[];
}

export const INDIA_LOCATIONS: StateOption[] = [
  {
    state: "Andhra Pradesh",
    cities: [
      "Amaravati", "Anantapur", "Chittoor", "Eluru", "Guntur", "Kadapa",
      "Kakinada", "Kurnool", "Nellore", "Ongole", "Rajahmundry",
      "Srikakulam", "Tirupati", "Vijayawada", "Visakhapatnam", "Vizianagaram",
    ],
  },
  {
    state: "Arunachal Pradesh",
    cities: ["Itanagar", "Naharlagun", "Pasighat", "Tezpur"],
  },
  {
    state: "Assam",
    cities: [
      "Dibrugarh", "Dispur", "Guwahati", "Jorhat", "Nagaon",
      "Silchar", "Sivasagar", "Tezpur", "Tinsukia",
    ],
  },
  {
    state: "Bihar",
    cities: [
      "Arrah", "Aurangabad", "Bhagalpur", "Bihar Sharif", "Darbhanga",
      "Gaya", "Muzaffarpur", "Patna", "Purnia", "Saharsa",
    ],
  },
  {
    state: "Chhattisgarh",
    cities: [
      "Bhilai", "Bilaspur", "Durg", "Jagdalpur", "Korba",
      "Raigarh", "Raipur", "Rajnandgaon",
    ],
  },
  {
    state: "Goa",
    cities: [
      "Margao", "Mapusa", "Panaji", "Ponda", "Vasco da Gama",
    ],
  },
  {
    state: "Gujarat",
    cities: [
      "Ahmedabad", "Anand", "Bharuch", "Bhavnagar", "Gandhinagar",
      "Jamnagar", "Junagadh", "Mehsana", "Nadiad", "Rajkot",
      "Surat", "Vadodara", "Valsad",
    ],
  },
  {
    state: "Haryana",
    cities: [
      "Ambala", "Faridabad", "Gurgaon", "Hisar", "Karnal",
      "Panipat", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar",
    ],
  },
  {
    state: "Himachal Pradesh",
    cities: [
      "Baddi", "Dharamshala", "Hamirpur", "Mandi", "Shimla", "Solan",
    ],
  },
  {
    state: "Jharkhand",
    cities: [
      "Bokaro", "Deoghar", "Dhanbad", "Dumka", "Giridih",
      "Jamshedpur", "Ranchi",
    ],
  },
  {
    state: "Karnataka",
    cities: [
      "Ballari", "Belagavi", "Bengaluru", "Bidar", "Davanagere",
      "Dharwad", "Hassan", "Hubli", "Kalaburagi", "Mangaluru",
      "Mysuru", "Shivamogga", "Tumakuru", "Udupi",
    ],
  },
  {
    state: "Kerala",
    cities: [
      "Alappuzha", "Ernakulam", "Kochi", "Kollam", "Kozhikode",
      "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram",
      "Thrissur", "Wayanad",
    ],
  },
  {
    state: "Madhya Pradesh",
    cities: [
      "Bhopal", "Gwalior", "Indore", "Jabalpur", "Katni",
      "Rewa", "Sagar", "Satna", "Ujjain",
    ],
  },
  {
    state: "Maharashtra",
    cities: [
      "Ahmednagar", "Akola", "Amravati", "Aurangabad", "Chandrapur",
      "Dhule", "Jalgaon", "Kolhapur", "Latur", "Mumbai",
      "Nagpur", "Nashik", "Navi Mumbai", "Pimpri-Chinchwad", "Pune",
      "Sangli", "Satara", "Solapur", "Thane",
    ],
  },
  {
    state: "Manipur",
    cities: ["Churachandpur", "Imphal", "Thoubal"],
  },
  {
    state: "Meghalaya",
    cities: ["Shillong", "Tura"],
  },
  {
    state: "Mizoram",
    cities: ["Aizawl", "Lunglei"],
  },
  {
    state: "Nagaland",
    cities: ["Dimapur", "Kohima"],
  },
  {
    state: "Odisha",
    cities: [
      "Angul", "Balasore", "Baripada", "Berhampur", "Bhadrak",
      "Bhubaneswar", "Bolangir", "Brahmapur", "Cuttack",
      "Dhenkanal", "Jeypore", "Jharsuguda", "Kendrapara", "Kendujhar",
      "Khordha", "Koraput", "Malkangiri", "Nabarangpur", "Nayagarh",
      "Paradip", "Phulbani", "Puri", "Rayagada", "Rourkela",
      "Sambalpur", "Sonepur", "Sundargarh", "Talcher", "Titlagarh",
    ],
  },
  {
    state: "Punjab",
    cities: [
      "Amritsar", "Bathinda", "Chandigarh", "Firozpur", "Jalandhar",
      "Ludhiana", "Moga", "Mohali", "Pathankot", "Patiala",
    ],
  },
  {
    state: "Rajasthan",
    cities: [
      "Ajmer", "Alwar", "Bikaner", "Jaipur", "Jodhpur",
      "Kota", "Sikar", "Udaipur",
    ],
  },
  {
    state: "Sikkim",
    cities: ["Gangtok", "Namchi"],
  },
  {
    state: "Tamil Nadu",
    cities: [
      "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul",
      "Erode", "Kanchipuram", "Karur", "Krishnagiri", "Madurai",
      "Nagapattinam", "Namakkal", "Pudukkottai", "Salem", "Thanjavur",
      "Theni", "Tiruchirappalli", "Tirunelveli", "Tiruppur", "Tiruvannamalai",
      "Vellore", "Villupuram", "Virudhunagar",
    ],
  },
  {
    state: "Telangana",
    cities: [
      "Hyderabad", "Karimnagar", "Khammam", "Nalgonda",
      "Nizamabad", "Secunderabad", "Warangal",
    ],
  },
  {
    state: "Tripura",
    cities: ["Agartala", "Dharmanagar"],
  },
  {
    state: "Uttar Pradesh",
    cities: [
      "Agra", "Aligarh", "Allahabad", "Bareilly", "Firozabad",
      "Ghaziabad", "Gorakhpur", "Jhansi", "Kanpur", "Lucknow",
      "Mathura", "Meerut", "Moradabad", "Muzaffarnagar", "Noida",
      "Varanasi",
    ],
  },
  {
    state: "Uttarakhand",
    cities: [
      "Dehradun", "Haridwar", "Haldwani", "Roorkee", "Rishikesh",
    ],
  },
  {
    state: "West Bengal",
    cities: [
      "Asansol", "Bardhaman", "Durgapur", "Howrah", "Kolkata",
      "Malda", "Siliguri",
    ],
  },
  // Union Territories
  {
    state: "Andaman & Nicobar Islands",
    cities: ["Port Blair"],
  },
  {
    state: "Chandigarh (UT)",
    cities: ["Chandigarh"],
  },
  {
    state: "Dadra & Nagar Haveli and Daman & Diu",
    cities: ["Daman", "Diu", "Silvassa"],
  },
  {
    state: "Delhi (NCT)",
    cities: [
      "Connaught Place", "Dwarka", "Janakpuri", "Laxmi Nagar",
      "New Delhi", "Rohini", "Saket", "Vasant Kunj",
    ],
  },
  {
    state: "Jammu & Kashmir",
    cities: ["Jammu", "Srinagar"],
  },
  {
    state: "Ladakh",
    cities: ["Kargil", "Leh"],
  },
  {
    state: "Lakshadweep",
    cities: ["Kavaratti"],
  },
  {
    state: "Puducherry",
    cities: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
  },
];

export const STATE_NAMES = INDIA_LOCATIONS.map((s) => s.state);

/** Get city list for a state (empty array if not found) */
export function getCitiesForState(state: string): string[] {
  return INDIA_LOCATIONS.find((s) => s.state === state)?.cities ?? [];
}

// ── Localities for well-known target cities only ─────────────────────────────
// For any other city the user simply types the locality themselves.

const KNOWN_LOCALITIES: Record<string, string[]> = {
  // Tamil Nadu
  Chennai: [
    "T. Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR", "ECR",
    "Tambaram", "Porur", "Perambur", "Kodambakkam", "Mylapore", "Nungambakkam",
    "Kilpauk", "Poonamallee", "Sholinganallur", "Perungudi", "Guindy", "Chromepet",
    "Ambattur", "Avadi", "Madhavaram", "Kolathur",
  ],
  Coimbatore: [
    "RS Puram", "Peelamedu", "Saibaba Colony", "Gandhipuram", "Singanallur",
    "Vadavalli", "Race Course", "Townhall", "Kuniyamuthur", "Thudiyalur",
    "Ondipudur", "Ukkadam", "Ganapathy",
  ],
  Madurai: [
    "KK Nagar", "Anna Nagar", "Avaniyapuram", "Goripalayam", "Palanganatham",
    "Thiruparankundram", "Subramania Nagar", "SS Colony", "Alagar Koil Road",
    "Iyer Bungalow", "Vilangudi",
  ],
  Tiruchirappalli: [
    "Thillai Nagar", "KK Nagar", "Srirangam", "Woraiyur", "Ariyamangalam",
    "Palpannai", "Tennur", "Golden Rock", "Kattur",
  ],
  Salem: [
    "Fairlands", "Suramangalam", "Hasthampatti", "Shevapet", "Omalur Road",
    "Kondalampatti", "Ammapet", "Alagapuram",
  ],
  Tirunelveli: [
    "Palayamkottai", "Melapalayam", "Nanguneri", "Ambasamudram", "Vallioor",
    "Krishnapuram",
  ],
  Vellore: [
    "Katpadi", "Sathuvachari", "Thorapadi", "VIT", "Boodheri",
    "Kosapet", "Gandhi Nagar",
  ],
  Erode: [
    "Perundurai", "Bhavani", "Gobichettipalayam", "Chennimalai", "Kavundampalayam",
  ],
  Tiruppur: [
    "Avinashi Road", "Palladam", "Mangalam", "Kumaran Nagar", "Veerapandi",
    "Anupparpalayam",
  ],
  Thanjavur: [
    "Bypass Road", "Medical College Road", "Vallam", "Kumbakonam Road", "Srinivasa Nagar",
  ],
  // Maharashtra
  Pune: [
    "Hinjewadi", "Baner", "Wakad", "Kothrud", "Viman Nagar", "Hadapsar",
    "Kalyani Nagar", "Koregaon Park", "Aundh", "Undri", "Warje",
    "Kondhwa", "Shivajinagar", "Camp", "Magarpatta", "Mundhwa",
    "Kharadi", "Bibwewadi", "Pashan", "Sus Road",
  ],
  "Pimpri-Chinchwad": [
    "Pimpri", "Chinchwad", "Bhosari", "Moshi", "Akurdi",
    "Nigdi", "Ravet", "Punawale", "Tathawade",
  ],
  // Odisha
  Bhubaneswar: [
    "Acharya Vihar", "AG Colony", "Ashok Nagar", "Baramunda", "Bapuji Nagar",
    "Bhoi Nagar", "Chandrasekharpur", "Damana", "Duck Pond",
    "Dumduma", "Forest Park", "Gajapati Nagar", "Infocity", "IRC Village",
    "Jayadev Vihar", "Jaydev Vihar", "Khandagiri", "Khordha Road",
    "Laxmisagar", "Lingaraj Nagar", "Mancheswar", "Master Canteen",
    "Nayapalli", "Old Town", "Patia", "Pokhariput", "Rasulgarh",
    "Saheed Nagar", "Sainik School Area", "Shastri Nagar", "Shreeram Nagar",
    "Tamando", "Trident Academy Area", "Unit 1", "Unit 2", "Unit 3",
    "Unit 4", "Unit 6", "Unit 8", "Unit 9", "Uttara",
    "Vani Vihar", "VSS Nagar", "Xim University Area",
  ],
  Cuttack: [
    "Arundaya Market", "Badambadi", "Barabati", "Buxi Bazar",
    "CDA Colony", "Chaudhury Bazar", "College Square",
    "Dolamundai", "Govind Nagar", "Khan Nagar", "Mahanadi Vihar",
    "Malgodown", "Markat Nagar", "Nayabazar", "Netaji Subhash Road",
    "Nuabazar", "Purunabaazar", "Ranihat", "Roxy Lane",
    "Salepur Road", "Samantarapur", "Stadium Road", "Subudhipur",
    "Sutahat", "Swastik Nagar", "Tulasipur",
  ],
  Rourkela: [
    "Basanti Colony", "Bisra Road", "Bond Colony", "Chhend Colony",
    "Civil Township", "Deopali", "Fertilizer Township",
    "Gardencity", "Ispat Colony", "Kachery Road", "Koelnagar",
    "Mahima Nagar", "Mangal Bhawan", "Panposh", "Plant Site",
    "Rail Vihar", "Sector 1", "Sector 2", "Sector 4",
    "Sector 6", "Sector 10", "Sector 11", "Sector 15",
    "Sector 16", "Sector 18", "Sector 19", "Sector 20",
    "Shaktinagar", "Udit Nagar", "Vedvyas",
  ],
  Berhampur: [
    "Bada Bazar", "Brahmapur Town", "Gandhi Nagar", "Gaudabada",
    "Golanthara", "Hata Road", "Jagannath Prasad Area",
    "Kali Mandir Area", "Kamapalli", "Lanjipalli",
    "Nilakantha Nagar", "Old Town", "Rangeilunda", "Roxy Road",
    "Sahadevkhunta", "Sai Nagar", "Sitalapalli", "Tata Bazar",
  ],
  Sambalpur: [
    "Ainthapali", "Budharaja", "Dhanupali", "Gandhi Nagar",
    "Hirakud", "Khetrajpur", "Laxmi Talkies Area", "Mahanadi Vihar",
    "Modipara", "Naktideul", "Nuapali", "Ololing",
    "Power House Road", "Sambalpur Town", "Sasan Road", "Uditnagar",
  ],
  Puri: [
    "Chakratirtha Road", "CT Road", "Grand Road", "Hospital Road",
    "Lokanath Colony", "Mochi Sahi", "Pentakota", "Saradha Bali",
    "Shankarmath", "Sipasarubali", "Swargadwar", "Temple Road",
    "VIP Road",
  ],
  Balasore: [
    "Bahanaga", "Balia Sahi", "Balasore Town", "Basta",
    "Chandipur Road", "Fakir Mohan Colony", "Gandhi Nagar",
    "Nuapada", "Remuna", "Soro", "Station Bazaar",
  ],
  Baripada: [
    "Ashram Chhak", "Baripada Town", "Bhanjpur",
    "Gouri Shankar Nagar", "Pandit Colony", "Rairangpur Road",
    "Station Road", "Takatpur",
  ],
  Bhadrak: [
    "Bhadrak Town", "Chandabali Road", "Puruna Bazar",
    "Salheswar", "Station Road",
  ],
  Jeypore: [
    "Church Road", "Koraput Road", "Laxmi Nagar",
    "Nabarangpur Road", "Telenga Sahi", "Town Hall Area",
  ],
  Jharsuguda: [
    "Belpahar", "Brajrajnagar", "Gandhi Nagar",
    "NALCO Township", "Nehru Nagar", "Station Road",
  ],
  Angul: [
    "Angul Town", "Jagannath Colony", "NALCO Area",
    "NTPC Township", "Station Road", "Talcher Road",
  ],
  Talcher: [
    "Colliery Area", "MCL Township", "Old Town",
    "Power House Colony", "NTPC Colony",
  ],
  Paradip: [
    "IOC Township", "New Paradip", "Old Town",
    "Port Area", "Refinery Colony",
  ],
  Rayagada: [
    "Chandrapur Road", "Gandhi Nagar", "INDAL Township",
    "Rayagada Town", "Station Road",
  ],
  Koraput: [
    "Airport Road", "Balda", "Collectorate Area",
    "Jeypore Road", "Koraput Town", "Laxmi Nagar",
  ],
  Dhenkanal: [
    "Bhuban Road", "Dhenkanal Town", "Gandhi Nagar",
    "Kamakhyanagar Road", "Station Road",
  ],
  Kendrapara: [
    "Aul", "Gandhi Nagar", "Kendrapara Town",
    "Marshaghai", "Pattamundai",
  ],
  Sundargarh: [
    "Bisra", "Civil Station Area", "Rourkela Road",
    "Sundargarh Town",
  ],
};

/** Get localities for a city.
 *  Returns known localities if available, otherwise empty array
 *  (UI should then show a plain text input). */
export function getLocalitiesForCity(city: string): string[] {
  return KNOWN_LOCALITIES[city] ?? [];
}
