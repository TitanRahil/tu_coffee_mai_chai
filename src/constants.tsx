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
import ChickenRollImg from './components/imgs/chicken roll.jpg';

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
import GrilledChickenImg from './components/imgs/Tandoori_chicken_on_grill_pan_ac2a7c8237.jpg';
import BiryaniImg from './components/imgs/Chicken_biryani_in_copper_handi_0e1915f7a1.jpg';
import MughlaiImg from './components/imgs/Mughlai_chicken_dish_copper_bowl_009eb10938.jpg';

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
    price: '₹99',
    category: 'drink',
    image: OreoShakeImg
  },
  {
    id: 's2',
    name: 'Cheesy Fries',
    description: 'Golden crispy fries smothered in a generous pour of melted cheese sauce, topped with jalapeños and a smoky seasoning kick.',
    price: '₹99',
    category: 'side',
    image: LoadedFriesImg
  },
  {
    id: 's3',
    name: 'TCMC Spl Fried Tandoori Chicken Burger',
    description: 'Our house special — a crispy fried chicken patty marinated overnight in tandoori spices, layered with smoky mayo, fresh onions, and crunchy lettuce on a toasted brioche bun.',
    price: '₹199',
    category: 'burger',
    image: SmashBurgerImg
  }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm-new-1',
    name: 'Grilled Chicken',
    description: 'Juicy and smoky grilled chicken prepared with authentic spices and served hot.',
    price: '₹249',
    category: 'grilled-chicken',
    image: GrilledChickenImg
  },
  {
    id: 'm-new-2',
    name: 'Chicken Biryani',
    description: 'Authentic dum biryani cooked beautifully with fragrant rice and tender chicken.',
    price: '₹299',
    category: 'biryani',
    image: BiryaniImg
  },
  {
    id: 'm-new-3',
    name: 'Mughlai Chicken',
    description: 'Rich, creamy and flavorful authentic Mughlai chicken curry.',
    price: '₹349',
    category: 'mughlai',
    image: MughlaiImg
  },
  {
    id: 'm1',
    name: 'Tandoori Chicken Pizza',
    description: 'A smoky, bold pizza loaded with juicy tandoori chicken tikka chunks, caramelized onions, bell peppers, and a generous mozzarella melt — finished with a drizzle of mint chutney.',
    price: '₹199',
    category: 'pizza',
    image: MenuPizzaImg
  },
  {
    id: 'm2',
    name: 'Fried Tandoori Chicken Burger',
    description: 'Crispy fried chicken patty marinated in tandoori spices, layered with smoky mayo, fresh onions, and crunchy lettuce on a toasted bun.',
    price: '₹149',
    category: 'burgers-fries',
    image: AustinBurgerImg
  },
  {
    id: 'm3',
    name: 'Chocolate Shake',
    description: 'Thick, indulgent, and loaded with rich chocolate flavour — blended with premium cocoa, vanilla ice cream, and topped with a swirl of whipped cream.',
    price: '₹99',
    category: 'shakes',
    image: MenuShakeImg
  },
  {
    id: 'm4',
    name: 'CHICKEN HOT WINGS\n4 PCS',
    description: 'Juicy chicken wings marinated in tandoori spices and grilled to perfection.',
    price: '₹149',
    category: 'chicken',
    image: WingsImg
  },
  {
    id: 'm5',
    name: 'Classic Wrap',
    description: 'A soft flour wrap packed with tender grilled chicken, crisp lettuce, onions, and a smoky mayo drizzle — rolled tight and served hot.',
    price: '₹99',
    category: 'sandwich',
    image: ChickenRollImg
  },
  {
    id: 'm6',
    name: 'Classic Coffee',
    description: 'A bold, smooth cup brewed fresh to order — rich espresso balanced with the perfect amount of steamed milk. Simple, strong, and satisfying.',
    price: '₹50',
    category: 'coffee',
    image: MenuCoffeeImg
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
    title: 'Grilled Chicken',
    image: GrilledChickenImg,
    id: 'grilled-chicken'
  },
  {
    title: 'Biryani',
    image: BiryaniImg,
    id: 'biryani'
  },
  {
    title: 'Mughlai',
    image: MughlaiImg,
    id: 'mughlai'
  },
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