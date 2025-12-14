import crashlytics from '@react-native-firebase/crashlytics';


export const COLOR_PAIR = [
    { id: 0, primary: '#B2456E', secondary: '#552619' },
    { id: 1, primary: '#31473A', secondary: '#7C8363' },
    { id: 2, primary: '#00246B', secondary: '#8AB6F9' },
    { id: 3, primary: '#DC3E26', secondary: '#EDCD44' },
    { id: 4, primary: '#224193', secondary: '#DF3C5F' },
];

export function retrieveVerificationCode(sms: any) {
    const codeRegExp = /\d{4}/m;
    const code = sms?.match(codeRegExp)?.[0];
    return code ?? null;
}

export const galleryImages = [
  'https://picsum.photos/200/150?1',
  'https://picsum.photos/200/150?2',
  'https://picsum.photos/200/150?3',
  'https://picsum.photos/200/150?1',
  'https://picsum.photos/200/150?2',
  'https://picsum.photos/200/150?3',
];

export const reviews = [
  {
    name: 'Jenny Wilson',
    date: 'Dec 10, 2024',
    text: 'Very nice and comfortable hotel, thank you for accompanying my vacation!',
    rating: 5,
  },
  {
    name: 'Guy Hawkins',
    date: 'Dec 09, 2024',
    text: 'Very beautiful hotel, my family and I are very satisfied with the service!',
    rating: 4,
  },
  {
    name: 'Kristin Watson',
    date: 'Dec 08, 2024',
    text: 'The rooms are very comfortable and the natural views are amazing!',
    rating: 5,
  },
];

export const recentSearches = [
  'Palazzo Hotel',
  'Amsterdam, Netherlands',
  'London, United Kingdom',
  'Martinez Cannes Hotel',
  'Istanbul',
  'Palms Casino',
];

export const searchResults = [
  {
    id: '1',
    name: 'Le Bristol Hotel',
    location: 'Istanbul, Turkiye',
    price: 27,
    rating: 4.8,
    reviews: 4981,
    image: { uri: 'https://unsplash.it/400/300?image=1012' },
    isBookmarked: false,
  },
  {
    id: '2',
    name: 'Maison Souquet',
    location: 'Paris, France',
    price: 35,
    rating: 4.8,
    reviews: 4378,
    image: { uri: 'https://unsplash.it/400/300?image=1014' },
    isBookmarked: true,
  },
  {
    id: '3',
    name: 'Le Meurice Hotel',
    location: 'London, UK',
    price: 32,
    rating: 4.6,
    reviews: 3672,
    image: { uri: 'https://unsplash.it/400/300?image=1021' },
    isBookmarked: false,
  },
];

export const recommendedHotels = [
  {
    id: '1',
    name: 'Emeralda De Hotel',
    location: 'Paris, France',
    price: 29,
    rating: 4.8,
    reviews: 120,
    image: { uri: 'https://unsplash.it/400/300?image=1051' },
    isBookmarked: true,
  },
  {
    id: '2',
    name: 'Laluxe Stay',
    location: 'Istanbul, Turkiye',
    price: 32,
    rating: 4.3,
    reviews: 95,
    image: { uri: 'https://unsplash.it/400/300?image=1067' },
    isBookmarked: false,
  },
  {
    id: '3',
    name: 'Hotel Riviera',
    location: 'Barcelona, Spain',
    price: 40,
    rating: 4.5,
    reviews: 80,
    image: { uri: 'https://unsplash.it/400/300?image=1080' },
    isBookmarked: true,
  },
];

export const recentHotels = [
  {
    id: '4',
    name: 'President Hotel',
    location: 'Paris, France',
    price: 3500,
    rating: 4.8,
    reviews: 4378,
    image: { uri: 'https://unsplash.it/400/300?image=1011' },
    isBookmarked: true,
  },
  {
    id: '5',
    name: 'Palms Casino',
    location: 'Amsterdam, Netherlands',
    price: 2900,
    rating: 4.9,
    reviews: 5283,
    image: { uri: 'https://unsplash.it/400/300?image=1018' },
    isBookmarked: false,
  },
  {
    id: '6',
    name: 'Palazzo Versace',
    location: 'Rome, Italy',
    price: 3600,
    rating: 4.7,
    reviews: 3277,
    image: { uri: 'https://unsplash.it/400/300?image=1023' },
    isBookmarked: true,
  },
  {
    id: '7',
    name: 'Bulgari Resort',
    location: 'Istanbul, Turkiye',
    price: 2700,
    rating: 4.8,
    reviews: 4981,
    image: { uri: 'https://unsplash.it/400/300?image=1035' },
    isBookmarked: false,
  },
  {
    id: '8',
    name: 'Martinez Cannes',
    location: 'London, UK',
    price: 3200,
    rating: 4.6,
    reviews: 3672,
    image: { uri: 'https://unsplash.it/400/300?image=1045' },
    isBookmarked: false,
  },
];

export const Constants = {
Storage : {
  CurrentLocation : 'CurrentLocation',
},
};
