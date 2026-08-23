export type MenuCategory = 'coffee' | 'coldDrinks' | 'snacks' | 'desserts';

export type MenuItem = {
  name: string;
  price: string;
  image: string;
};

export const cafeData = {
  name: 'BrewHouse',
  shortName: 'CAFÉ',
  label: 'WELCOME TO BREWHOUSE',
  tagline: 'Good Coffee, Great Moments',
  description: 'A cozy place to enjoy your coffee, delicious food and unforgettable moments.',
  logo: '☕',
  heroImage: '/images/hero/ChatGPT_Image_Aug_23,_2026,_08_25_56_PM.png',
  phone: '+919876543210',
  whatsapp: '919876543210',
  address: '123 Coffee Street',
  city: 'Pune, Maharashtra 411001',
  hours: '08:00 AM – 10:00 PM',
  hoursNote: 'Open Every Day',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=123+Coffee+Street+Pune',
  mapEmbed: 'https://www.google.com/maps?q=Pune%2C%20Maharashtra&output=embed',
  menu: {
    coffee: [
      { name: 'Cappuccino', price: '₹149', image: 'https://images.pexels.com/photos/6612654/pexels-photo-6612654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Classic Americano', price: '₹129', image: 'https://images.pexels.com/photos/10740339/pexels-photo-10740339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Caramel Latte', price: '₹179', image: 'https://images.pexels.com/photos/17671395/pexels-photo-17671395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Mocha', price: '₹169', image: 'https://images.pexels.com/photos/35966526/pexels-photo-35966526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
    ],
    coldDrinks: [
      { name: 'Iced Latte', price: '₹159', image: 'https://images.pexels.com/photos/10740339/pexels-photo-10740339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Cold Brew', price: '₹179', image: 'https://images.pexels.com/photos/17671395/pexels-photo-17671395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Berry Fizz', price: '₹149', image: 'https://images.pexels.com/photos/2174069/pexels-photo-2174069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
    ],
    snacks: [
      { name: 'Veg Sandwich', price: '₹199', image: 'https://images.pexels.com/photos/6612654/pexels-photo-6612654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Avocado Toast', price: '₹229', image: 'https://images.pexels.com/photos/17671395/pexels-photo-17671395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Truffle Fries', price: '₹189', image: 'https://images.pexels.com/photos/2174069/pexels-photo-2174069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
    ],
    desserts: [
      { name: 'Chocolate Brownie', price: '₹129', image: 'https://images.pexels.com/photos/17671395/pexels-photo-17671395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Tiramisu Cup', price: '₹179', image: 'https://images.pexels.com/photos/35966526/pexels-photo-35966526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
      { name: 'Baked Cheesecake', price: '₹199', image: 'https://images.pexels.com/photos/2174069/pexels-photo-2174069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
    ],
  } satisfies Record<MenuCategory, MenuItem[]>,
  gallery: [
    { src: 'https://images.pexels.com/photos/2174069/pexels-photo-2174069.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Warm café interior' },
    { src: 'https://images.pexels.com/photos/29784272/pexels-photo-29784272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Barista preparing coffee' },
    { src: 'https://images.pexels.com/photos/6612654/pexels-photo-6612654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Coffee served at the counter' },
    { src: 'https://images.pexels.com/photos/17671395/pexels-photo-17671395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Coffee and dessert' },
    { src: 'https://images.pexels.com/photos/35966526/pexels-photo-35966526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', alt: 'Quiet café corner' },
  ],
};

export const categoryLabels: Record<MenuCategory, string> = {
  coffee: 'Coffee',
  coldDrinks: 'Cold Drinks',
  snacks: 'Snacks',
  desserts: 'Desserts',
};
