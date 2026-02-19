import React from 'react';
import { MenuItem, Review, Feature } from './types';
import OreoShakeImg from './components/imgs/Generate_202601201932.jpg';
import LoadedFriesImg from './components/imgs/Closeup_of_loaded_202601191718.jpg';
import SmashBurgerImg from './components/imgs/Make_this_iamge_202601201954.jpg';

import ClassicSmashImg from './components/imgs/A_cinematic_photograph_202601191717.jpg';
import AustinBurgerImg from './components/imgs/Generate_a_img_202601202016.jpg';
import WingsImg from './components/imgs/Generate_an_image_202601201955.jpg';
import ShakeImg from './components/imgs/Generate_img_of_202601202014.jpg';
import VegBurgerImg from './components/imgs/Generate_img_of_202601202013.jpg';
import RingsImg from './components/imgs/Generate_img_of_202601202001.jpg';

import MenuBurgerFriesImg from './components/imgs/menu_burger_fries.jpg';
import MenuChaiImg from './components/imgs/menu_chai.jpg';
import MenuCoffeeImg from './components/imgs/menu_coffee.jpg';
import MenuCrispyChickenImg from './components/imgs/menu_crispy_chicken.jpg';
import MenuDessertImg from './components/imgs/menu_dessert.jpg';
import MenuMocktailImg from './components/imgs/menu_mocktail.jpg';
import MenuNoodlesImg from './components/imgs/menu_noodles.jpg';
import MenuPastaImg from './components/imgs/menu_pasta_garlicbread.jpg';
import MenuPizzaImg from './components/imgs/menu_pizza.jpg';
import MenuSandwichImg from './components/imgs/menu_sandwich.jpg';
import MenuShakeImg from './components/imgs/menu_shake.jpg';

import MenuMomosImg from './components/imgs/menu_momos.jpg';

// Icons
export const Icons = {
  Flame: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.243-2.143.706-3.086C6.333 12.823 7.6 13.6 8.5 14.5z" /></svg>
  ),
  Moon: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>
  ),
  Zap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
  ),
  Instagram: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
  ),
  ArrowDown: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m19 12-7 7-7-7" /></svg>
  ),
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  )
};

// Data
export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Freshly Prepared-Always',
    description: 'We simply brew fresh. Every cup is crafted to order for that genuine aroma and taste you can’t fake.',
    icon: <Icons.Flame />,
  },
  {
    id: 'f2',
    title: '5 PM to 4 AM',
    description: 'When the rest of Delhi sleeps, we’re just getting started. The ultimate fuel for your night out.',
    icon: <Icons.Moon />,
  },
  {
    id: 'f3',
    title: 'Great Food with Great Vibes',
    description: 'Premium ingredients, fresh snacks, and house-made specials. No gimmicks, just damn good vibes.',
    icon: <Icons.Zap />,
  },
];

export const SIGNATURE_PICKS: MenuItem[] = [
  {
    id: 's1',
    name: 'Midnight Oreo Shake',
    description: 'A towering masterpiece. Vanilla bean soft serve spun with double crushed Oreos, topped with a mountain of whipped cream and cookie dust. Served in a chilled glass.',
    price: '₹249',
    category: 'drink',
    image: OreoShakeImg
  },
  {
    id: 's2',
    name: 'Loaded Masala Fries',
    description: 'Crispy fries tossed in peri-peri masala, topped with liquid cheese, chopped onions, jalapeños, and tandoori mayo drizzle.',
    price: '₹199',
    category: 'side',
    isSpicy: true,
    image: LoadedFriesImg
  },
  {
    id: 's3',
    name: 'The Tughlakabad King',
    description: 'Double grilled patties, melted cheese splice, caramelized onions, crisp lettuce, and our secret makhani sauce on a brioche bun.',
    price: '₹299',
    category: 'burger',
    image: SmashBurgerImg
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Classic Burger',
    description: 'Our signature crispy veg patty, fresh lettuce, tomatoes, onions, and classic mayo on a soft bun.',
    price: '₹229',
    category: 'burger',
    image: ClassicSmashImg
  },
  {
    id: 'm2',
    name: 'Paneer Makhani Burger',
    description: 'Grilled paneer slab, rich makhani gravy sauce, onions, and crisp lettuce.',
    price: '₹179',
    category: 'burger',
    image: AustinBurgerImg
  },
  {
    id: 'm3',
    name: 'Spicy Veggie Delight',
    description: 'Mixed vegetable patty with indian spices, mint mayo, and cheese slice.',
    price: '₹149',
    category: 'burger',
    image: VegBurgerImg
  },
  {
    id: 'm4',
    name: 'Tandoori Wings',
    description: 'Juicy chicken wings marinated in tandoori spices and grilled to perfection.',
    price: '₹249',
    category: 'side',
    image: WingsImg
  },
  {
    id: 'm5',
    name: 'Kurkure Onion Rings',
    description: 'Beer-battered onion rings dusted with chat masala, served with mint chutney.',
    price: '₹149',
    category: 'side',
    image: RingsImg
  },
  {
    id: 'm6',
    name: 'Kesar Pista Shake',
    description: 'Rich and creamy shake blended with saffron, pistachios, and vanilla ice cream.',
    price: '₹199',
    category: 'drink',
    image: ShakeImg
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    text: "Bhai sach bolu toh raat ko 2 baje yeh jagah life saver hai. Loaded fries next level hain, ek baar khaoge toh addict ho jaoge.",
    author: "Rahul S.",
    rating: 5
  },
  {
    id: 'r2',
    text: "Finally Delhi mein ek aisi jagah jo late tak khuli rehti hai aur taste bhi proper premium hai. Vibe bilkul mast hai, perfect chill spot.",
    author: "Priya M.",
    rating: 5
  },
  {
    id: 'r3',
    text: "Burger toh solid hai boss, honestly best I’ve had around yahan side mein. Aur unka playlist… pura mood set ho jata hai.",
    author: "Amit K.",
    rating: 5
  }
];

export const MENU_CATEGORIES = [
  {
    title: 'Burgers & Fries',
    image: MenuBurgerFriesImg,
    id: 'burgers-fries'
  },
  {
    title: 'Pizza',
    image: MenuPizzaImg,
    id: 'pizza'
  },
  {
    title: 'Shakes',
    image: MenuShakeImg,
    id: 'shakes'
  },
  {
    title: 'Mocktails',
    image: MenuMocktailImg,
    id: 'mocktails'
  },
  {
    title: 'Pasta & Garlic Bread',
    image: MenuPastaImg,
    id: 'pasta'
  },
  {
    title: 'Sandwich & Rolls',
    image: MenuSandwichImg,
    id: 'sandwich'
  },
  {
    title: 'Maggie/Noodles & Rice',
    image: MenuNoodlesImg,
    id: 'maggie'
  },
  {
    title: 'Momos',
    image: MenuMomosImg,
    id: 'momos'
  },
  {
    title: 'Chicken Strips',
    image: MenuCrispyChickenImg,
    id: 'chicken'
  },
  {
    title: 'Desserts',
    image: MenuDessertImg,
    id: 'desserts'
  },
  {
    title: 'Coffee',
    image: MenuCoffeeImg,
    id: 'coffee'
  },
  {
    title: 'Chai',
    image: MenuChaiImg,
    id: 'chai'
  }
];