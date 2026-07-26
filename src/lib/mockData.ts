import { ListingData } from "@/types/listing";

export interface RoomCategoryInfo {
  name: string;
  amenitiesText: string;
  coverSrc: string;
  photoCount: number;
}

export const roomCategories: RoomCategoryInfo[] = [
  {
    name: "Living room 1",
    amenitiesText: "Sofa · Air conditioning · Ceiling fan · TV",
    coverSrc: "/assets/Living room 1/1.jpg",
    photoCount: 3,
  },
  {
    name: "Living room 2",
    amenitiesText: "Ceiling fan · Hot tub",
    coverSrc: "/assets/Living room 2/File02.jpeg",
    photoCount: 7,
  },
  {
    name: "Full kitchen",
    amenitiesText:
      "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery",
    coverSrc: "/assets/Full Kitchen/imgi_42_56c44812-52c0-4481-90d8-101ec1f34c7a-D8YM_FVx.jpg",
    photoCount: 2,
  },
  {
    name: "Bedroom",
    amenitiesText:
      "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi",
    coverSrc: "/assets/Bedroom/1.jpeg",
    photoCount: 6,
  },
  {
    name: "Full bathroom",
    amenitiesText: "Hairdryer · Hot water · Shampoo · Shower gel",
    coverSrc: "/assets/Full Bathroom/1.jpg",
    photoCount: 1,
  },
  {
    name: "Gym",
    amenitiesText: "Air conditioning · Gym · Exercise equipment · Ceiling fan",
    coverSrc: "/assets/Gym/1.jpg",
    photoCount: 5,
  },
  {
    name: "Exterior",
    amenitiesText: "",
    coverSrc: "/assets/Exterior/1.jpg",
    photoCount: 6,
  },
  {
    name: "Pool",
    amenitiesText: "Pool",
    coverSrc: "/assets/Pool/1.jpg",
    photoCount: 3,
  },
  {
    name: "Additional photos",
    amenitiesText: "",
    coverSrc: "/assets/Additional Photos/1.jpg",
    photoCount: 10,
  },
];

export interface NearbyStay {
  id: string;
  title: string;
  images: string[];
  price: string;
  rating: string;
}

export const nearbyStays: NearbyStay[] = [
  {
    id: "stay-1",
    title: "Beautiful Studio with a view to die for",
    images: ["/assets/File34.jpeg", "/assets/File35.jpeg", "/assets/File36.jpeg"],
    price: "₹23,600",
    rating: "4.91",
  },
  {
    id: "stay-2",
    title: "NAQAB - 1bhk with private pool",
    images: ["/assets/File37.jpeg", "/assets/File38.jpeg", "/assets/File39.jpeg"],
    price: "₹42,218",
    rating: "4.95",
  },
  {
    id: "stay-3",
    title: "Greentique Luxury Flat with plunge pool, Calangute",
    images: ["/assets/File40.jpeg", "/assets/File41.jpeg", "/assets/File42.jpeg"],
    price: "₹44,506",
    rating: "4.94",
  },
  {
    id: "stay-4",
    title: "The Tropical Studio | 5 mins to Beach",
    images: ["/assets/File43.jpeg", "/assets/File44.jpeg", "/assets/File45.jpeg"],
    price: "₹22,824",
    rating: "4.96",
  },
  {
    id: "stay-5",
    title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
    images: ["/assets/File46.jpeg", "/assets/File47.jpeg", "/assets/File48.jpeg"],
    price: "₹39,942",
    rating: "4.95",
  },
];

export const listingData: ListingData = {
  id: "mirashya-ug10",
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10",
  subtitle: "Serviced apartment in Candolim, India",
  location: "Candolim, Goa, India",
  rating: 4.95,
  reviewsCount: 19,
  isGuestFavorite: true,
  guestFavoriteRank: "One of the most loved homes on Airbnb, according to guests",
  specs: {
    guests: 3,
    bedrooms: 1,
    beds: 1,
    baths: 1,
  },
  pricePerNight: 5699,
  originalPricePerNight: 6299,
  cleaningFee: 850,
  serviceFee: 620,
  photos: [
    // Living room 1 (3 images)
    { id: 0, src: "/assets/Living room 1/1.jpg", alt: "Living room 1 - Sofa, Air conditioning, Ceiling fan, TV", room: "Living room 1" },
    { id: 1, src: "/assets/Living room 1/2.jpg", alt: "Living room 1 - Seating area & decor", room: "Living room 1" },
    { id: 2, src: "/assets/Living room 1/3.jpg", alt: "Living room 1 - Entertainment perspective", room: "Living room 1" },

    // Living room 2 (7 images)
    { id: 3, src: "/assets/Living room 2/File02.jpeg", alt: "Living room 2 - Dining & lounge area", room: "Living room 2" },
    { id: 4, src: "/assets/Living room 2/File03.jpeg", alt: "Living room 2 - Jacuzzi view", room: "Living room 2" },
    { id: 5, src: "/assets/Living room 2/File04.jpeg", alt: "Living room 2 - Ambient illumination", room: "Living room 2" },
    { id: 6, src: "/assets/Living room 2/File44.jpeg", alt: "Living room 2 - Smart TV view", room: "Living room 2" },
    { id: 7, src: "/assets/Living room 2/File45.jpeg", alt: "Living room 2 - Seating detail", room: "Living room 2" },
    { id: 8, src: "/assets/Living room 2/File46.jpeg", alt: "Living room 2 - Sofa detail", room: "Living room 2" },
    { id: 9, src: "/assets/Living room 2/File47.jpeg", alt: "Living room 2 - Overall perspective", room: "Living room 2" },

    // Full kitchen (2 images)
    { id: 10, src: "/assets/Full Kitchen/imgi_42_56c44812-52c0-4481-90d8-101ec1f34c7a-D8YM_FVx.jpg", alt: "Full kitchen - Countertop & cabinets", room: "Full kitchen" },
    { id: 11, src: "/assets/Full Kitchen/imgi_43_ddc853d7-e658-405c-bedc-8f31106c447e-cSyHIF8F.jpg", alt: "Full kitchen - Appliances & tea kettle", room: "Full kitchen" },

    // Bedroom (6 images)
    { id: 12, src: "/assets/Bedroom/1.jpeg", alt: "Bedroom - King double bed", room: "Bedroom" },
    { id: 13, src: "/assets/Bedroom/2.jpeg", alt: "Bedroom - Nightstand & lamps", room: "Bedroom" },
    { id: 14, src: "/assets/Bedroom/3.jpeg", alt: "Bedroom - Wardrobe & mirror", room: "Bedroom" },
    { id: 15, src: "/assets/Bedroom/4.jpg", alt: "Bedroom - High-speed wifi work desk", room: "Bedroom" },
    { id: 16, src: "/assets/Bedroom/5.jpeg", alt: "Bedroom - Plush pillows", room: "Bedroom" },
    { id: 17, src: "/assets/Bedroom/6.jpeg", alt: "Bedroom - Sunlight window view", room: "Bedroom" },

    // Full bathroom (1 image)
    { id: 18, src: "/assets/Full Bathroom/1.jpg", alt: "Full bathroom - Private Jacuzzi & shower", room: "Full bathroom" },

    // Gym (5 images)
    { id: 19, src: "/assets/Gym/1.jpg", alt: "Gym - Fitness center equipment", room: "Gym" },
    { id: 20, src: "/assets/Gym/2.jpg", alt: "Gym - Treadmill & free weights", room: "Gym" },
    { id: 21, src: "/assets/Gym/3.jpg", alt: "Gym - Yoga mats area", room: "Gym" },
    { id: 22, src: "/assets/Gym/4.jpg", alt: "Gym - Dumbbells rack", room: "Gym" },
    { id: 23, src: "/assets/Gym/5.jpg", alt: "Gym - Exercise bikes", room: "Gym" },

    // Exterior (6 images)
    { id: 24, src: "/assets/Exterior/1.jpg", alt: "Exterior - Building front view", room: "Exterior" },
    { id: 25, src: "/assets/Exterior/2.jpg", alt: "Exterior - Garden evening light", room: "Exterior" },
    { id: 26, src: "/assets/Exterior/3.jpg", alt: "Exterior - Complex facade", room: "Exterior" },
    { id: 27, src: "/assets/Exterior/4.jpg", alt: "Exterior - Gated entrance", room: "Exterior" },
    { id: 28, src: "/assets/Exterior/5.jpeg", alt: "Exterior - Surrounding tropical greenery", room: "Exterior" },
    { id: 29, src: "/assets/Exterior/6.jpg", alt: "Exterior - Aerial property view", room: "Exterior" },

    // Pool (3 images)
    { id: 30, src: "/assets/Pool/1.jpg", alt: "Pool - Swimming pool view", room: "Pool" },
    { id: 31, src: "/assets/Pool/2.jpg", alt: "Pool - Crystal clear pool water", room: "Pool" },
    { id: 32, src: "/assets/Pool/3.jpeg", alt: "Pool - Night illumination", room: "Pool" },

    // Additional photos (10 images)
    { id: 33, src: "/assets/Additional Photos/1.jpg", alt: "Additional photos - Balcony lounge", room: "Additional photos" },
    { id: 34, src: "/assets/Additional Photos/2.jpg", alt: "Additional photos - Vanity mirror detail", room: "Additional photos" },
    { id: 35, src: "/assets/Additional Photos/3.jpg", alt: "Additional photos - Entrance hallway", room: "Additional photos" },
    { id: 36, src: "/assets/Additional Photos/4.jpg", alt: "Additional photos - Toiletries shelf", room: "Additional photos" },
    { id: 37, src: "/assets/Additional Photos/5.jpg", alt: "Additional photos - Glass shower door", room: "Additional photos" },
    { id: 38, src: "/assets/Additional Photos/6.jpg", alt: "Additional photos - Sun loungers deck", room: "Additional photos" },
    { id: 39, src: "/assets/Additional Photos/7.jpg", alt: "Additional photos - Garden walkway", room: "Additional photos" },
    { id: 40, src: "/assets/Additional Photos/8.jpg", alt: "Additional photos - Kitchenware set", room: "Additional photos" },
    { id: 41, src: "/assets/Additional Photos/9.jpg", alt: "Additional photos - Pool side view", room: "Additional photos" },
    { id: 42, src: "/assets/Additional Photos/10.jpg", alt: "Additional photos - Patio seating area", room: "Additional photos" },
  ],
  host: {
    name: "Mirashya Homes",
    avatar: "/assets/host.jpeg",
    isSuperhost: true,
    yearsHosting: 2,
    coHosts: [
      { name: "Sharath", avatar: "/assets/host.jpeg" },
      { name: "Aman Dev Pahwa", avatar: "/assets/host.jpeg" },
      { name: "Maria Karen Priyanka", avatar: "/assets/host.jpeg" },
      { name: "Simran", avatar: "/assets/host.jpeg" },
      { name: "Pallavi", avatar: "/assets/host.jpeg" },
      { name: "Sanyukta", avatar: "/assets/host.jpeg" },
    ],
    bio: "Passionate hospitality host offering premium luxury stays in Candolim, Goa. Born in the 80s. Where I went to school: NICMAR GOA.",
    rating: 4.68,
    reviewsCount: 1463,
    responseRate: "100%",
    responseTime: "within an hour",
  },
  amenities: [
    { iconName: "Kitchen", title: "Kitchen", available: true },
    { iconName: "Wifi", title: "Wifi", available: true },
    { iconName: "Workspace", title: "Dedicated workspace", available: true },
    { iconName: "Parking", title: "Free parking on premises", available: true },
    { iconName: "Pool", title: "Pool", available: true },
    { iconName: "HotTub", title: "Hot tub", available: true },
    { iconName: "Pets", title: "Pets allowed", available: true },
    { iconName: "Camera", title: "Exterior security cameras on property", available: true },
    { iconName: "Alarm", title: "Carbon monoxide alarm", available: false },
    { iconName: "Alarm", title: "Smoke alarm", available: false },
  ],
  metrics: [
    { name: "Cleanliness", score: 5.0, icon: "/assets/cleanliness.png" },
    { name: "Accuracy", score: 5.0, icon: "/assets/accuracy.png" },
    { name: "Check-in", score: 5.0, icon: "/assets/hospitality.png" },
    { name: "Communication", score: 5.0, icon: "/assets/comfort.png" },
    { name: "Location", score: 4.8, icon: "/assets/location.png" },
    { name: "Value", score: 4.8, icon: "/assets/condition.png" },
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Amit",
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "2 months ago",
      stayDuration: "2 months on Airbnb",
      comment: "Very helpful and responsive team. Safe and peaceful stay. Loved everything about the property.",
    },
    {
      id: "rev-2",
      author: "Aheesh",
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "2 weeks ago",
      stayDuration: "3 years on Airbnb",
      comment: "We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.",
    },
    {
      id: "rev-3",
      author: "Samiksha",
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "May 2026",
      stayDuration: "8 months on Airbnb",
      comment: "the host nitish was really great help",
    },
    {
      id: "rev-4",
      author: "Vedant",
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "May 2026",
      stayDuration: "4 years on Airbnb",
      comment: "We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...",
    },
    {
      id: "rev-5",
      author: "Vaibhav S",
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "May 2026",
      stayDuration: "3 years on Airbnb",
      comment: "Great experience living out there , can't expect more , will always look for it in the future and will recommend my friends too.",
    },
    {
      id: "rev-6",
      author: "Mohd",
      avatar: "/assets/file25.jpeg",
      rating: 5,
      date: "May 2026",
      stayDuration: "5 years on Airbnb",
      comment: "Great place. Exactly as described in the listing.",
    },
  ],
};
