export interface PhotoItem {
  id: number;
  src: string;
  alt: string;
  room: string;
  category?: string;
}

export interface ReviewMetric {
  name: string;
  score: number;
  icon: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  stayDuration: string;
  comment: string;
}

export interface HostInfo {
  name: string;
  avatar: string;
  isSuperhost: boolean;
  yearsHosting: number;
  coHosts?: { name: string; avatar: string }[];
  bio: string;
  rating: number;
  reviewsCount: number;
  responseRate: string;
  responseTime: string;
}

export interface AmenityItem {
  iconName: string;
  title: string;
  description?: string;
  available: boolean;
}

export interface ListingData {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  rating: number;
  reviewsCount: number;
  isGuestFavorite: boolean;
  guestFavoriteRank?: string;
  specs: {
    guests: number;
    bedrooms: number;
    beds: number;
    baths: number;
  };
  pricePerNight: number;
  originalPricePerNight?: number;
  cleaningFee: number;
  serviceFee: number;
  photos: PhotoItem[];
  host: HostInfo;
  amenities: AmenityItem[];
  reviews: ReviewItem[];
  metrics: ReviewMetric[];
}
