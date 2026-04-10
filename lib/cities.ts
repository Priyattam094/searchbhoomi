// Target cities — Tamil Nadu + Pune region
// Only these cities should be shown in dropdowns; we show active listings per city

export interface CityOption {
  city: string;
  state: string;
  localities: string[];
}

export const TARGET_CITIES: CityOption[] = [
  // Tamil Nadu
  {
    city: "Chennai",
    state: "Tamil Nadu",
    localities: [
      "T. Nagar", "Anna Nagar", "Adyar", "Velachery", "OMR", "ECR",
      "Tambaram", "Porur", "Perambur", "Kodambakkam", "Mylapore", "Nungambakkam",
      "Kilpauk", "Poonamallee", "Sholinganallur", "Perungudi", "Guindy", "Chromepet",
    ],
  },
  {
    city: "Coimbatore",
    state: "Tamil Nadu",
    localities: [
      "RS Puram", "Peelamedu", "Saibaba Colony", "Gandhipuram", "Singanallur",
      "Vadavalli", "Race Course", "Townhall", "Kuniyamuthur", "Thudiyalur",
    ],
  },
  {
    city: "Madurai",
    state: "Tamil Nadu",
    localities: [
      "KK Nagar", "Anna Nagar", "Avaniyapuram", "Goripalayam", "Palanganatham",
      "Thiruparankundram", "Subramania Nagar", "SS Colony", "Alagar Koil Road",
    ],
  },
  {
    city: "Tiruchirappalli",
    state: "Tamil Nadu",
    localities: [
      "Thillai Nagar", "KK Nagar", "Srirangam", "Woraiyur", "Ariyamangalam",
      "Palpannai", "Tennur", "Golden Rock",
    ],
  },
  {
    city: "Salem",
    state: "Tamil Nadu",
    localities: [
      "Fairlands", "Suramangalam", "Hasthampatti", "Shevapet", "Omalur Road",
      "Kondalampatti", "Ammapet",
    ],
  },
  {
    city: "Tirunelveli",
    state: "Tamil Nadu",
    localities: [
      "Palayamkottai", "Melapalayam", "Nanguneri", "Ambasamudram", "Vallioor",
    ],
  },
  {
    city: "Vellore",
    state: "Tamil Nadu",
    localities: [
      "Katpadi", "Sathuvachari", "Thorapadi", "VIT", "Boodheri",
    ],
  },
  {
    city: "Erode",
    state: "Tamil Nadu",
    localities: [
      "Perundurai", "Bhavani", "Gobichettipalayam", "Chennimalai",
    ],
  },
  {
    city: "Tiruppur",
    state: "Tamil Nadu",
    localities: [
      "Avinashi Road", "Palladam", "Mangalam", "Kumaran Nagar", "Veerapandi",
    ],
  },
  {
    city: "Thanjavur",
    state: "Tamil Nadu",
    localities: [
      "Bypass Road", "Medical College Road", "Vallam", "Kumbakonam Road",
    ],
  },
  // Pune / Maharashtra
  {
    city: "Pune",
    state: "Maharashtra",
    localities: [
      "Hinjewadi", "Baner", "Wakad", "Kothrud", "Viman Nagar", "Hadapsar",
      "Kalyani Nagar", "Koregaon Park", "Aundh", "Pimpri-Chinchwad",
      "Undri", "Warje", "Kondhwa", "Shivajinagar", "Camp", "Magarpatta",
    ],
  },
  {
    city: "Pimpri-Chinchwad",
    state: "Maharashtra",
    localities: [
      "Pimpri", "Chinchwad", "Bhosari", "Moshi", "Akurdi", "Nigdi", "Ravet",
    ],
  },
];

export const CITY_NAMES = TARGET_CITIES.map((c) => c.city);

export function getLocalitiesForCity(city: string): string[] {
  return TARGET_CITIES.find((c) => c.city === city)?.localities ?? [];
}

export function getStateForCity(city: string): string {
  return TARGET_CITIES.find((c) => c.city === city)?.state ?? "";
}
