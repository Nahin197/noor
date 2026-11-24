export interface CityLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  defaultMethod?: number;
}

export const PRESET_LOCATIONS: CityLocation[] = [
  // Bangladesh
  { city: "Dhaka", country: "Bangladesh", latitude: 23.8103, longitude: 90.4125, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Chattogram", country: "Bangladesh", latitude: 22.3569, longitude: 91.7832, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Sylhet", country: "Bangladesh", latitude: 24.8949, longitude: 91.8687, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Rajshahi", country: "Bangladesh", latitude: 24.3745, longitude: 88.6042, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Khulna", country: "Bangladesh", latitude: 22.8456, longitude: 89.5403, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Barishal", country: "Bangladesh", latitude: 22.701, longitude: 90.3535, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Rangpur", country: "Bangladesh", latitude: 25.7439, longitude: 89.2752, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Mymensingh", country: "Bangladesh", latitude: 24.7471, longitude: 90.4203, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Cumilla", country: "Bangladesh", latitude: 23.4607, longitude: 91.1809, timezone: "Asia/Dhaka", defaultMethod: 1 },
  { city: "Cox's Bazar", country: "Bangladesh", latitude: 21.4272, longitude: 92.0058, timezone: "Asia/Dhaka", defaultMethod: 1 },

  // Saudi Arabia
  { city: "Makkah", country: "Saudi Arabia", latitude: 21.4225, longitude: 39.8262, timezone: "Asia/Riyadh", defaultMethod: 4 },
  { city: "Madinah", country: "Saudi Arabia", latitude: 24.4672, longitude: 39.6112, timezone: "Asia/Riyadh", defaultMethod: 4 },
  { city: "Riyadh", country: "Saudi Arabia", latitude: 24.7136, longitude: 46.6753, timezone: "Asia/Riyadh", defaultMethod: 4 },
  { city: "Jeddah", country: "Saudi Arabia", latitude: 21.4858, longitude: 39.1925, timezone: "Asia/Riyadh", defaultMethod: 4 },

  // UAE & Gulf
  { city: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708, timezone: "Asia/Dubai", defaultMethod: 16 },
  { city: "Abu Dhabi", country: "United Arab Emirates", latitude: 24.4539, longitude: 54.3773, timezone: "Asia/Dubai", defaultMethod: 16 },
  { city: "Doha", country: "Qatar", latitude: 25.2854, longitude: 51.531, timezone: "Asia/Qatar", defaultMethod: 10 },
  { city: "Kuwait City", country: "Kuwait", latitude: 29.3759, longitude: 47.9774, timezone: "Asia/Kuwait", defaultMethod: 9 },

  // South Asia
  { city: "Karachi", country: "Pakistan", latitude: 24.8607, longitude: 67.0011, timezone: "Asia/Karachi", defaultMethod: 1 },
  { city: "Lahore", country: "Pakistan", latitude: 31.5204, longitude: 74.3587, timezone: "Asia/Karachi", defaultMethod: 1 },
  { city: "Islamabad", country: "Pakistan", latitude: 33.6844, longitude: 73.0479, timezone: "Asia/Karachi", defaultMethod: 1 },
  { city: "New Delhi", country: "India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata", defaultMethod: 1 },
  { city: "Kolkata", country: "India", latitude: 22.5726, longitude: 88.3639, timezone: "Asia/Kolkata", defaultMethod: 1 },
  { city: "Hyderabad", country: "India", latitude: 17.385, longitude: 78.4867, timezone: "Asia/Kolkata", defaultMethod: 1 },

  // Southeast Asia
  { city: "Kuala Lumpur", country: "Malaysia", latitude: 3.139, longitude: 101.6869, timezone: "Asia/Kuala_Lumpur", defaultMethod: 11 },
  { city: "Singapore", country: "Singapore", latitude: 1.3521, longitude: 103.8198, timezone: "Asia/Singapore", defaultMethod: 11 },
  { city: "Jakarta", country: "Indonesia", latitude: -6.2088, longitude: 106.8456, timezone: "Asia/Jakarta", defaultMethod: 11 },

  // Middle East & Turkey
  { city: "Istanbul", country: "Turkey", latitude: 41.0082, longitude: 28.9784, timezone: "Europe/Istanbul", defaultMethod: 13 },
  { city: "Ankara", country: "Turkey", latitude: 39.9334, longitude: 32.8597, timezone: "Europe/Istanbul", defaultMethod: 13 },
  { city: "Cairo", country: "Egypt", latitude: 30.0444, longitude: 31.2357, timezone: "Africa/Cairo", defaultMethod: 5 },

  // Europe
  { city: "London", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276, timezone: "Europe/London", defaultMethod: 3 },
  { city: "Birmingham", country: "United Kingdom", latitude: 52.4862, longitude: -1.8904, timezone: "Europe/London", defaultMethod: 3 },
  { city: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522, timezone: "Europe/Paris", defaultMethod: 12 },
  { city: "Berlin", country: "Germany", latitude: 52.52, longitude: 13.405, timezone: "Europe/Berlin", defaultMethod: 3 },

  // North America
  { city: "New York", country: "United States", latitude: 40.7128, longitude: -74.006, timezone: "America/New_York", defaultMethod: 2 },
  { city: "Chicago", country: "United States", latitude: 41.8781, longitude: -87.6298, timezone: "America/Chicago", defaultMethod: 2 },
  { city: "Los Angeles", country: "United States", latitude: 34.0522, longitude: -118.2437, timezone: "America/Los_Angeles", defaultMethod: 2 },
  { city: "Toronto", country: "Canada", latitude: 43.6532, longitude: -79.3832, timezone: "America/Toronto", defaultMethod: 2 },

  // Oceania
  { city: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093, timezone: "Australia/Sydney", defaultMethod: 3 },
  { city: "Melbourne", country: "Australia", latitude: -37.8136, longitude: 144.9631, timezone: "Australia/Melbourne", defaultMethod: 3 },
];

export function getCountries(): string[] {
  return Array.from(new Set(PRESET_LOCATIONS.map((loc) => loc.country)));
}

export function getCitiesByCountry(country: string): CityLocation[] {
  return PRESET_LOCATIONS.filter((loc) => loc.country === country);
}
