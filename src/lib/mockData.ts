import { ListingData } from "@/types/listing";

export interface RoomCategoryInfo {
  name: string;
  amenitiesText: string;
  coverSrc: string;
}

export const roomCategories: RoomCategoryInfo[] = [
  {
    name: "Living room 1",
    amenitiesText: "Sofa · Air conditioning · Ceiling fan · TV",
    coverSrc: "/assets/File02.jpeg",
  },
  {
    name: "Living room 2",
    amenitiesText: "Ceiling fan · Hot tub",
    coverSrc: "/assets/File03.jpeg",
  },
  {
    name: "Full kitchen",
    amenitiesText:
      "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery",
    coverSrc: "/assets/File04.jpeg",
  },
  {
    name: "Bedroom",
    amenitiesText:
      "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi",
    coverSrc: "/assets/File05.jpeg",
  },
  {
    name: "Full bathroom",
    amenitiesText: "Hairdryer · Hot water · Shampoo · Shower gel",
    coverSrc: "/assets/File08.jpeg",
  },
  {
    name: "Gym",
    amenitiesText: "Air conditioning · Gym · Exercise equipment · Ceiling fan",
    coverSrc: "/assets/File30.jpeg",
  },
  {
    name: "Exterior",
    amenitiesText: "",
    coverSrc: "/assets/File31.jpeg",
  },
  {
    name: "Pool",
    amenitiesText: "Pool",
    coverSrc: "/assets/File32.jpeg",
  },
  {
    name: "Additional photos",
    amenitiesText: "",
    coverSrc: "/assets/File33.jpeg",
  },
];

export interface NearbyStay {
  id: string;
  title: string;
  images: string[];
  price: string;
  rating: string;
  isSuperhost?: boolean;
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
    {
      id: 0,
      src: "/assets/File02.jpeg",
      alt: "Living room 1 - Sofa, Air conditioning, Ceiling fan, TV",
      room: "Living room 1",
    },
    {
      id: 1,
      src: "/assets/File03.jpeg",
      alt: "Living room 1 - Spacious seating & warm lighting",
      room: "Living room 1",
    },
    {
      id: 2,
      src: "/assets/File04.jpeg",
      alt: "Living room 2 - Dining & entertainment view",
      room: "Living room 2",
    },
    {
      id: 3,
      src: "/assets/File05.jpeg",
      alt: "Full kitchen - Modern setup with appliances",
      room: "Full kitchen",
    },
    {
      id: 4,
      src: "/assets/File06.jpeg",
      alt: "Bedroom - King bed with plush linens",
      room: "Bedroom",
    },
    {
      id: 5,
      src: "/assets/File08.jpeg",
      alt: "Full bathroom - Private Jacuzzi bath",
      room: "Full bathroom",
    },
    {
      id: 6,
      src: "/assets/File30.jpeg",
      alt: "Gym - Fitness center with modern equipment",
      room: "Gym",
    },
    {
      id: 7,
      src: "/assets/File31.jpeg",
      alt: "Exterior - Building front view and lush greenery",
      room: "Exterior",
    },
    {
      id: 8,
      src: "/assets/File32.jpeg",
      alt: "Pool - Outdoor swimming pool & sun loungers",
      room: "Pool",
    },
    {
      id: 9,
      src: "/assets/File33.jpeg",
      alt: "Additional photo - Balcony view",
      room: "Additional photos",
    },
    {
      id: 10,
      src: "/assets/File34.jpeg",
      alt: "Living room 1 - Accent seating & decor",
      room: "Living room 1",
    },
    {
      id: 11,
      src: "/assets/File35.jpeg",
      alt: "Living room 2 - Ambient lighting detail",
      room: "Living room 2",
    },
    {
      id: 12,
      src: "/assets/File36.jpeg",
      alt: "Full kitchen - Breakfast counter",
      room: "Full kitchen",
    },
    {
      id: 13,
      src: "/assets/File37.jpeg",
      alt: "Bedroom - Nightstand and lamps",
      room: "Bedroom",
    },
    {
      id: 14,
      src: "/assets/File38.jpeg",
      alt: "Full bathroom - Vanity mirror & shower",
      room: "Full bathroom",
    },
    {
      id: 15,
      src: "/assets/File39.jpeg",
      alt: "Gym - Treadmill & weights area",
      room: "Gym",
    },
    {
      id: 16,
      src: "/assets/File40.jpeg",
      alt: "Exterior - Evening garden ambiance",
      room: "Exterior",
    },
    {
      id: 17,
      src: "/assets/File41.jpeg",
      alt: "Pool - Crystal clear pool water",
      room: "Pool",
    },
    {
      id: 18,
      src: "/assets/File42.jpeg",
      alt: "Additional photo - Entrance hallway",
      room: "Additional photos",
    },
    {
      id: 19,
      src: "/assets/File43.jpeg",
      alt: "Bedroom - Wardrobe & dressing table",
      room: "Bedroom",
    },
    {
      id: 20,
      src: "/assets/File44.jpeg",
      alt: "Full bathroom - Premium toiletries",
      room: "Full bathroom",
    },
    {
      id: 21,
      src: "/assets/File45.jpeg",
      alt: "Living room 1 - Smart TV & sound system",
      room: "Living room 1",
    },
    {
      id: 22,
      src: "/assets/File46.jpeg",
      alt: "Full kitchen - Espresso machine & tea kettle",
      room: "Full kitchen",
    },
    {
      id: 23,
      src: "/assets/File47.jpeg",
      alt: "Exterior - Complex architecture view",
      room: "Exterior",
    },
    {
      id: 24,
      src: "/assets/File48.jpeg",
      alt: "Pool - Night illumination",
      room: "Pool",
    },
    {
      id: 25,
      src: "/assets/File49.jpeg",
      alt: "Additional photo - Relaxing lounge spot",
      room: "Additional photos",
    },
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
      avatar: "/assets/host.jpeg",
      rating: 5,
      date: "May 2026",
      stayDuration: "5 years on Airbnb",
      comment: "Great place. Exactly as described in the listing.",
    },
  ],
};
