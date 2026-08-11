import React, { useEffect, useRef, useState, MouseEvent } from 'react';
import { MapPin, Phone, Instagram, ChevronDown, ChevronLeft, ChevronRight, Plus, X, Search, Clock, Coffee, Utensils, Calendar, Sparkles, Check } from 'lucide-react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: any;
  }
}

// --- TypeScript Interfaces ---
interface MenuItem {
  id: number;
  name: string;
  price: number;
  desc?: string;
  tags?: string[];
  image: string;
}

interface MenuCategory {
  category: string;
  icon: string;
  headerImage: string;
  items: MenuItem[];
}

// --- Verified Menu Data (Alcohol-Free, 95 Items with Prices in ETB) ---
const menuData: MenuCategory[] = [
  {
    category: "Breakfast",
    icon: "🥐",
    headerImage: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 1, name: "Pancake", price: 475, desc: "Fluffy golden pancakes served with maple syrup and whipped butter.", tags: ["Sweet", "Classic"], image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80" },
      { id: 2, name: "French Toast", price: 475, desc: "Artisanal brioche bread toasted with cinnamon and vanilla cream.", tags: ["Breakfast", "Popular"], image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80" },
      { id: 3, name: "Scrambled Egg", price: 475, desc: "Soft, velvety scrambled eggs prepared with fresh cream and herbs.", tags: ["High Protein"], image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80" },
      { id: 4, name: "Omelet", price: 475, desc: "Three-egg fluffy omelet stuffed with garden vegetables.", tags: ["Savory"], image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80" },
      { id: 5, name: "Cheddar Cheese Omelet", price: 555, desc: "Rich three-egg omelet loaded with melted aged cheddar.", tags: ["Cheesy", "Must Try"], image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80" },
      { id: 6, name: "Egg Sandwich", price: 455, desc: "Toasted artisanal bread with seasoned egg filling and fresh greens.", tags: ["Quick Bite"], image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80" },
      { id: 7, name: "Special Egg Sandwich", price: 525, desc: "Layered egg sandwich with melted cheese, tomato, and avocado.", tags: ["Signature"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 8, name: "Normal Chechebsa", price: 455, desc: "Traditional Ethiopian shredded flatbread tossed in berbere and spiced butter.", tags: ["Local Favorite"], image: "https://images.unsplash.com/photo-1541518763669-27fef04b14da?auto=format&fit=crop&w=600&q=80" },
      { id: 9, name: "Special Chechebsa", price: 555, desc: "Traditional chechebsa enriched with honey, eggs, and extra nitir qibe.", tags: ["House Special"], image: "https://images.unsplash.com/photo-1541518763669-27fef04b14da?auto=format&fit=crop&w=600&q=80" },
      { id: 10, name: "Special Fetira", price: 555, desc: "Flaky layered pastry served with spiced eggs and natural honey.", tags: ["Ethiopian Pick"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 11, name: "Fetira with Honey", price: 495, desc: "Crisp multi-layered fetira drizzled with pure Ethiopian highlands honey.", tags: ["Sweet"], image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80" },
      { id: 12, name: "Fetira with Egg", price: 495, desc: "Shedded fetira pancake folded with seasoned eggs.", tags: ["Savory"], image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80" },
      { id: 13, name: "Chocolate Crepe", price: 565, desc: "Paper-thin French crepe filled with warm rich chocolate ganache.", tags: ["Dessert"], image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80" },
      { id: 14, name: "Pistachio Crepe", price: 625, desc: "French crepe loaded with pure pistachio cream and toasted nuts.", tags: ["Premium"], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" },
      { id: 15, name: "Nutella Crepe with Oreo", price: 625, desc: "Crepe smothered in Nutella and layered with crushed Oreo cookies.", tags: ["Kids & Adults"], image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80" },
      { id: 16, name: "Nutella Crepe", price: 625, desc: "Classic warm crepe folded with generous Nutella hazelnut spread.", tags: ["Bestseller"], image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=600&q=80" },
      { id: 17, name: "Tripled Special Crepe", price: 695, desc: "Three-tier crepe tower with Nutella, pistachio, and Lotus biscoff layers.", tags: ["Ultimate Treat"], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Burger",
    icon: "🍔",
    headerImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 18, name: "Beef Burger", price: 695, desc: "Hand-crafted beef patty on a brioche bun with lettuce, pickles, and house sauce.", tags: ["Juicy", "Classic"], image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" },
      { id: 19, name: "Cheese Burger", price: 795, desc: "Sizzling beef patty topped with melted cheddar, caramelized onions, and signature glaze.", tags: ["Cheesy", "Favorite"], image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=600&q=80" },
      { id: 20, name: "Special Burger", price: 895, desc: "Double beef patty, fried egg, crispy onions, double cheese, and special Bole sauce.", tags: ["Chef's Special"], image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Hot Drinks",
    icon: "☕",
    headerImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 21, name: "Single Espresso", price: 140, desc: "Pure, intense Ethiopian highland espresso with velvety crema.", tags: ["Bold", "Pure"], image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=600&q=80" },
      { id: 22, name: "Double Espresso", price: 240, desc: "Double shot of single-origin Sidama beans pulled to perfection.", tags: ["Double Shot"], image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" },
      { id: 23, name: "Macchiato", price: 160, desc: "Traditional Ethiopian macchiato with a dollop of textured steamed milk.", tags: ["Local Classic"], image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },
      { id: 24, name: "Double Macchiato", price: 260, desc: "Double espresso base marked with thick microfoam.", tags: ["Strong"], image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80" },
      { id: 25, name: "Caramel Macchiato", price: 285, desc: "Rich espresso drizzled with homemade caramel sauce and vanilla milk.", tags: ["Sweet & Bold"], image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },
      { id: 26, name: "Americano", price: 160, desc: "Espresso diluted with hot water for a smooth, deep coffee flavor.", tags: ["Smooth"], image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" },
      { id: 27, name: "Cafe Bonbon", price: 265, desc: "Sweet condensed milk layered with a shot of strong espresso.", tags: ["Indulgent"], image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=600&q=80" },
      { id: 28, name: "Cappuccino", price: 295, desc: "Equal parts espresso, steamed milk, and dense airy foam sprinkled with cocoa.", tags: ["Italian Style"], image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80" },
      { id: 29, name: "Mochaccino", price: 295, desc: "Rich dark chocolate blended with espresso and silky steamed milk.", tags: ["Chocolate Coffee"], image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80" },
      { id: 30, name: "Fasting Macchiato", price: 225, desc: "Macchiato prepared with plant-based soy or almond milk for fasting days.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },
      { id: 31, name: "Fasting Double Macchiato", price: 265, desc: "Double espresso with plant milk microfoam.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80" },
      { id: 32, name: "Hot Milk", price: 195, desc: "Steamed creamy fresh milk infused with vanilla or cardamom.", tags: ["Comforting"], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80" },
      { id: 33, name: "Flat White", price: 195, desc: "Micro-foamed milk poured over a ristretto double shot.", tags: ["Barista Pick"], image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80" },
      { id: 34, name: "Black Tea", price: 120, desc: "Steeped Ethiopian black tea leaves with warm aromatic spices.", tags: ["Herbal"], image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" },
      { id: 35, name: "Tea Spris", price: 160, desc: "Layered spiced black tea and steamed milk.", tags: ["Traditional"], image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" },
      { id: 36, name: "Matcha Tea", price: 295, desc: "Ceremonial grade Japanese green tea whisked hot.", tags: ["Antioxidant"], image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80" },
      { id: 37, name: "Green Tea", price: 120, desc: "Light organic green tea infused with fresh mint leaves.", tags: ["Detox"], image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=600&q=80" },
      { id: 38, name: "Flavored Tea", price: 120, desc: "Infused black tea with choice of peach, lemon, or bergamot.", tags: ["Refreshing"], image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80" },
      { id: 39, name: "Special Tea", price: 220, desc: "House spice blend brewed with ginger, cinnamon, clove, and honey.", tags: ["Immunity Boost"], image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" },
      { id: 40, name: "Moringa Tea", price: 120, desc: "Superfood moringa leaf tea packed with nutrients.", tags: ["Healthy"], image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Hot Drinks Based",
    icon: "🥛",
    headerImage: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 41, name: "Spanish Latte", price: 325, desc: "Espresso blended with condensed milk and warm milk.", tags: ["Creamy", "Popular"], image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80" },
      { id: 42, name: "Vanilla Latte", price: 325, desc: "Steamed milk infused with Madagascar vanilla syrup and espresso.", tags: ["Sweet Aroma"], image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80" },
      { id: 43, name: "Pistachio Latte", price: 365, desc: "Silky latte enriched with creamy pistachio butter paste.", tags: ["Gourmet"], image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80" },
      { id: 44, name: "Caramel Latte", price: 365, desc: "Rich espresso combined with salted caramel syrup and velvety foam.", tags: ["Indulgent"], image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80" },
      { id: 45, name: "Matcha Latte", price: 495, desc: "Japanese ceremonial matcha steamed with creamy hot milk.", tags: ["Wellness"], image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80" },
      { id: 46, name: "Fasting Latte", price: 285, desc: "Latte crafted with soy milk for fasting periods.", tags: ["Vegan"], image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80" },
      { id: 47, name: "Cafe Latte", price: 285, desc: "Classic proportion of espresso topped with a generous cup of warm milk.", tags: ["Timeless"], image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80" },
      { id: 48, name: "Tea Latte", price: 265, desc: "Spiced black tea leaves infused in warm velvety milk foam.", tags: ["Chai Style"], image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80" },
      { id: 49, name: "Hot Chocolate", price: 325, desc: "Rich cocoa melted into steamed fresh milk with marshmallow toppings.", tags: ["Dessert Drink"], image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80" },
      { id: 50, name: "Affogato", price: 395, desc: "A scoop of artisanal vanilla ice cream drowned in hot espresso.", tags: ["Italian Delight"], image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=600&q=80" },
      { id: 51, name: "Winter Hot Chocolate", price: 385, desc: "Thick Belgian chocolate infused with cinnamon and whipped cream.", tags: ["Specialty"], image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Iced Drinks",
    icon: "🧊",
    headerImage: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 52, name: "Iced Americano", price: 195, desc: "Chilled espresso poured over ice and cold filtered water.", tags: ["Zero Sugar", "Cool"], image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80" },
      { id: 53, name: "Iced Latte", price: 325, desc: "Cold milk and fresh double espresso served over ice rocks.", tags: ["Refreshing"], image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
      { id: 54, name: "Iced Fasting Latte", price: 325, desc: "Iced espresso and cold almond/soy milk.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80" },
      { id: 55, name: "Iced Vanilla Latte", price: 365, desc: "Cold espresso, vanilla syrup, and chilled milk over ice.", tags: ["Sweet Refreshment"], image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" },
      { id: 56, name: "Iced Vanilla Latte Fasting", price: 365, desc: "Chilled vanilla plant milk with espresso over ice.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Main Dish",
    icon: "🍝",
    headerImage: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 57, name: "Philly Steak Sandwich with Croissant", price: 985, desc: "Tender sliced beef steak, caramelized peppers, and melted cheese in a flaky croissant.", tags: ["Chef Signature"], image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
      { id: 58, name: "Penne Chicken Alfredo", price: 895, desc: "Al dente penne in heavy garlic cream sauce with grilled chicken breast and parmesan.", tags: ["Italian Favorite"], image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80" },
      { id: 59, name: "Penne Pesto", price: 695, desc: "Penne tossed in freshly pounded basil pesto sauce and pine nuts.", tags: ["Fresh Herb"], image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80" },
      { id: 60, name: "Spaghetti Bolognese", price: 625, desc: "Slow-simmered minced beef tomato ragù served over classic spaghetti.", tags: ["Hearty"], image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80" },
      { id: 61, name: "Spaghetti with Tuna", price: 645, desc: "Flaked tuna cooked with capers, herbs, garlic, and tomato sauce.", tags: ["Seafood"], image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80" },
      { id: 62, name: "Spaghetti with Meat Sauce", price: 525, desc: "Traditional beef and herb sauce with al dente pasta.", tags: ["Classic"], image: "https://images.unsplash.com/photo-1598866594230-a7c127565944?auto=format&fit=crop&w=600&q=80" },
      { id: 63, name: "Spaghetti with Vegetable Sauce", price: 495, desc: "Seasonal garden vegetables sauteed in extra virgin olive oil and marinara.", tags: ["Vegetarian"], image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80" },
      { id: 64, name: "Spaghetti with Tomato Sauce", price: 495, desc: "Simple Italian plum tomato sauce topped with fresh basil.", tags: ["Vegan Friendly"], image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=600&q=80" },
      { id: 65, name: "Penne Pesto - Fasting", price: 565, desc: "Dairy-free basil pesto tossed with penne pasta.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Pizza",
    icon: "🍕",
    headerImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 66, name: "The Coffee Collection Pizza", price: 1400, desc: "Supreme loaded pizza with steak strips, chicken, mushrooms, bell peppers, and mozzarella.", tags: ["Ultimate Choice"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
      { id: 67, name: "Tuna Pizza", price: 1100, desc: "Light tomato base, tuna chunks, red onions, black olives, and mozzarella.", tags: ["Seafood"], image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
      { id: 68, name: "Pesto Pizza", price: 790, desc: "Herby basil pesto base, cherry tomatoes, and melted mozzarella cheese.", tags: ["Vegetarian"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" },
      { id: 69, name: "Fasting Pizza", price: 750, desc: "Crispy crust loaded with grilled zucchini, eggplant, mushrooms, and olive oil.", tags: ["Fasting/Vegan"], image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
      { id: 70, name: "Chicken Pizza", price: 1200, desc: "Seasoned chicken breast, sweet corn, onions, and stringy mozzarella.", tags: ["Popular"], image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Sandwich & Wrap",
    icon: "🌯",
    headerImage: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 71, name: "Chicken Wrap", price: 895, desc: "Grilled marinated chicken, garlic mayo, and crisp lettuce rolled in tortilla.", tags: ["Staff Pick"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 72, name: "Beef Wrap", price: 755, desc: "Spiced sautéed beef strips with bell peppers and house dip.", tags: ["Savory"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 73, name: "Tuna Wrap", price: 795, desc: "Flaked tuna, sweet corn, pickles, and light mayonnaise wrap.", tags: ["Seafood"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 74, name: "Veggie Wrap", price: 595, desc: "Hummus, cucumber, roasted red peppers, and spinach wrap.", tags: ["Healthy/Vegan"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 75, name: "Avocado Wrap", price: 595, desc: "Fresh Bole avocado slices, tomatoes, and greens in toasted tortilla.", tags: ["Superfood"], image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=600&q=80" },
      { id: 76, name: "Croissant Egg Sandwich with Cheese", price: 755, desc: "Flaky buttery croissant filled with warm scrambled eggs and cheddar.", tags: ["Gourmet"], image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
      { id: 77, name: "Croissant Egg Sandwich", price: 655, desc: "Warm croissant stuffed with seasoned eggs.", tags: ["Morning Delight"], image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80" },
      { id: 78, name: "Tuna Sandwich", price: 695, desc: "Classic tuna salad on fresh toasted baguette.", tags: ["Lunch Fav"], image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" },
      { id: 79, name: "Special Tuna Sandwich", price: 795, desc: "Double layer tuna baguette with avocado and boiled egg.", tags: ["Loaded"], image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Snack",
    icon: "🍟",
    headerImage: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 80, name: "Animal Fries - Regular", price: 625, desc: "Crispy fries smothered in house cheese sauce and caramelized onions.", tags: ["Loaded"], image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80" },
      { id: 81, name: "Animal Fries - Large", price: 755, desc: "Extra large bowl of signature animal style loaded fries.", tags: ["Shareable"], image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80" },
      { id: 82, name: "Spring Roll - Veggie (3pc)", price: 295, desc: "Crispy fried rolls filled with cabbage, carrots, and sweet chili dip.", tags: ["Crunchy"], image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
      { id: 83, name: "Spring Roll - Beef (3pc)", price: 395, desc: "Crispy pastry stuffed with seasoned minced beef and herbs.", tags: ["Savory"], image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80" },
      { id: 84, name: "French Fries", price: 425, desc: "Golden salted potato fries served with garlic mayo dip.", tags: ["Side"], image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" }
    ]
  },
  {
    category: "Treats",
    icon: "🍰",
    headerImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
    items: [
      { id: 85, name: "Cheesecake with Lotus", price: 650, desc: "Velvety New York cheesecake topped with crushed Biscoff Lotus crumble and warm spread.", tags: ["Bestseller"], image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80" },
      { id: 86, name: "Banana Cake", price: 195, desc: "Moist freshly baked banana loaf slice with walnnuts.", tags: ["Daily Fresh"], image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80" },
      { id: 87, name: "Plain Croissant", price: 295, desc: "Authentic French buttery croissant baked crisp and golden.", tags: ["Classic Pastry"], image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
      { id: 88, name: "English Cake", price: 195, desc: "Traditional fruit cake loaf slice infused with dried berries.", tags: ["Tea Time"], image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80" },
      { id: 89, name: "Nutella Croissant", price: 495, desc: "Flaky croissant filled with warm oozing Nutella hazelnut chocolate.", tags: ["Sweet Treat"], image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
      { id: 90, name: "Pistachio Croissant", price: 545, desc: "Croissant stuffed with rich pistachio praline cream.", tags: ["Luxury"], image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
      { id: 91, name: "Lotus Croissant", price: 545, desc: "Butter croissant coated in caramelized Biscoff Lotus drizzle.", tags: ["Signature"], image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
      { id: 92, name: "Chocolate Croissant", price: 495, desc: "Pain au chocolat with double dark chocolate batons.", tags: ["French"], image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
      { id: 93, name: "Cream Puff (2 sets)", price: 325, desc: "Two airy choux pastries filled with diplomat vanilla custard.", tags: ["Delicate"], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80" },
      { id: 94, name: "3 Set Cake", price: 295, desc: "Trio sampler of mini sponge cakes.", tags: ["Tasting Set"], image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80" },
      { id: 95, name: "Tiramisu", price: 650, desc: "Savoiardi ladyfingers soaked in Ethiopian espresso layered with mascarpone.", tags: ["Chef's Favorite"], image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80" }
    ]
  }
];

// --- 3D Interactive Card Component ---
const MenuItemCard: React.FC<{ item: MenuItem; onSelect: (item: MenuItem) => void }> = ({ item, onSelect }) => {
  const [style, setStyle] = useState<React.CSSProperties>({});
  
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1000px) rotateY(${x * 12}deg) rotateX(${y * -12}deg) translateZ(10px)`,
      transition: 'none'
    });
  };

  const handleMouseLeave = () => {
    setStyle({ 
      transform: 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)', 
      transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)' 
    });
  };

  return (
    <div 
      className="bg-[#18110D] border border-[#D4B595]/20 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[#D4B595]/15 hover:border-[#D4B595]/50 flex flex-col justify-between group transition-all duration-300"
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item)}
    >
      <div className="h-48 w-full bg-[#0D0805] overflow-hidden relative">
        <img 
          src={item.image} 
          alt={item.name} 
          className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80";
          }}
        />
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4B595]/30">
          <span className="text-[#D4B595] font-black text-sm">{item.price} ETB</span>
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#1E120D]/80 backdrop-blur-sm text-[#F9F6F0] border border-white/10">
              {item.tags[0]}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between bg-gradient-to-t from-[#18110D] to-[#211813]">
        <div>
          <h3 className="text-lg font-bold text-[#F9F6F0] mb-2 leading-snug group-hover:text-[#D4B595] transition-colors">{item.name}</h3>
          {item.desc && (
            <p className="text-xs text-[#F9F6F0]/70 line-clamp-2 leading-relaxed mb-4">{item.desc}</p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <span className="text-xs text-[#D4B595] font-medium flex items-center gap-1">
            <Sparkles size={12} /> Artisanal
          </span>
          <div className="w-8 h-8 rounded-full bg-[#D4B595] text-[#1E120D] flex items-center justify-center font-bold transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#F9F6F0]">
            <Plus size={16} />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 3D Interactive About Us Card Component ---
const About3DCard: React.FC = () => {
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1200px) rotateY(0deg) rotateX(0deg) translateZ(0px)',
    transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)'
  });
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({ opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setStyle({
      transform: `perspective(1200px) rotateY(${x * 22}deg) rotateX(${y * -22}deg) scale3d(1.03, 1.03, 1.03)`,
      transition: 'none'
    });
    setGlareStyle({
      opacity: 0.4,
      background: `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(212,181,149,0.6), transparent 70%)`
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1200px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)'
    });
    setGlareStyle({ opacity: 0, transition: 'opacity 0.6s ease' });
  };

  return (
    <div className="relative group">
      <div 
        className="aspect-square rounded-3xl overflow-hidden border border-[#D4B595]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative cursor-pointer transform-gpu transition-all duration-300 group-hover:border-[#D4B595] group-hover:shadow-[0_25px_60px_rgba(212,181,149,0.3)]"
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img 
          src="/1.1.jpg" 
          alt="The Coffee Collection Experience" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          onError={(e) => {
            e.currentTarget.src = "/1.1.png";
          }}
        />
        {/* Dynamic 3D Glare Light Reflection Effect */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10" 
          style={glareStyle} 
        />
        {/* Card Overlay with 3D Depth Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-8 pointer-events-none z-20">
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-[#D4B595] text-[#1E120D] mb-2 shadow-md">
              Bole • Addis Ababa
            </span>
            <div className="text-3xl font-black text-[#F9F6F0] drop-shadow-md">The Bole Experience</div>
            <div className="text-xs text-[#D4B595] font-semibold mt-1">Artisanal Coffee & Gourmet Bistro</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Hero Background Slider Component ---
const HERO_IMAGES = [
  '/1.1.jpg',
  '/3.jpg',
  '/4.jpg',
  '/5.png',
  '/6.jpg',
  '/7.jpg',
  '/1.png'
];

const HeroBackgroundSlider: React.FC<{ images?: string[]; interval?: number }> = ({ 
  images = HERO_IMAGES, 
  interval = 5000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images, interval]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#1E120D]">
      {/* Image Crossfade Stack */}
      {images.map((imgSrc, index) => (
        <div
          key={imgSrc + index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={imgSrc}
            alt={`The Coffee Collection Slide ${index + 1}`}
            className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-[6000ms] ease-out"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80";
            }}
          />
        </div>
      ))}

      {/* Dark Readability Overlay */}
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/75 via-black/55 to-[#110A07] pointer-events-none" />

      {/* Manual Slide Navigation Arrows */}
      <button
        onClick={handlePrev}
        aria-label="Previous Slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-[#D4B595] text-white hover:text-[#1E120D] border border-white/20 hover:border-[#D4B595] backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg opacity-70 hover:opacity-100"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next Slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/40 hover:bg-[#D4B595] text-white hover:text-[#1E120D] border border-white/20 hover:border-[#D4B595] backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-lg opacity-70 hover:opacity-100"
      >
        <ChevronRight size={22} />
      </button>

      {/* Slide Pagination Indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
              idx === currentIndex
                ? 'w-8 bg-[#D4B595] shadow-[0_0_10px_rgba(212,181,149,0.8)]'
                : 'w-2.5 bg-white/40 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(menuData[0].category);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // WhatsApp Reservation Form State
  const [bookingData, setBookingData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });

  // WhatsApp Reservation Handler
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "251909082208";
    const text = `*New Table Reservation - The Coffee Collection Addis*%0A%0A*Name:* ${encodeURIComponent(bookingData.name)}%0A*Phone:* ${encodeURIComponent(bookingData.phone)}%0A*Date:* ${encodeURIComponent(bookingData.date)}%0A*Time:* ${encodeURIComponent(bookingData.time)}%0A*Guests:* ${encodeURIComponent(bookingData.guests)}%0A*Notes:* ${encodeURIComponent(bookingData.notes || 'None')}`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
    setIsBookingOpen(false);
  };

  const currentCategoryData = menuData.find(c => c.category === activeCategory) || menuData[0];

  // Search filtering across all 95 menu items
  const allItems = menuData.flatMap(c => c.items);
  const filteredItems = searchQuery.trim() !== ''
    ? allItems.filter(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()) || (i.desc && i.desc.toLowerCase().includes(searchQuery.toLowerCase())))
    : currentCategoryData.items;

  return (
    <div className="font-sans bg-[#110A07] text-[#F9F6F0] min-h-screen selection:bg-[#D4B595] selection:text-[#110A07]">
      
      {/* GLOBAL NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#110A07]/85 backdrop-blur-md border-b border-white/10 px-6 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#home" className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-[#FAF6F0] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(212,181,149,0.3)] group-hover:scale-105 transition-transform overflow-hidden border border-[#D4B595]/40">
              <img 
                src="/2.2.jpg" 
                alt="The Coffee Collection Logo" 
                className="w-full h-full object-cover rounded-full" 
                onError={(e) => {
                  e.currentTarget.src = "/2.2.png";
                }}
              />
            </div>
            <div>
              <div className="text-lg md:text-xl font-black tracking-tighter text-[#F9F6F0] uppercase leading-none group-hover:text-[#D4B595] transition-colors">
                The Coffee Collection
              </div>
              <div className="text-[10px] tracking-widest text-[#D4B595] uppercase mt-0.5 font-semibold">
                Bole • Addis Ababa
              </div>
            </div>
          </a>

          <div className="hidden md:flex gap-8 text-xs font-bold tracking-widest text-[#F9F6F0] uppercase items-center">
            <a href="#home" className="hover:text-[#D4B595] transition-colors">Home</a>
            <a href="#menu" className="hover:text-[#D4B595] transition-colors">Menu (95 Items)</a>
            <a href="#about" className="hover:text-[#D4B595] transition-colors">About Us</a>
            <a href="#location" className="hover:text-[#D4B595] transition-colors">Location</a>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="bg-[#D4B595] text-[#1E120D] px-5 py-2.5 rounded-full font-extrabold hover:bg-[#F9F6F0] transition-colors shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Calendar size={14} /> Reserve Table
            </button>
          </div>

          <button 
            onClick={() => setIsBookingOpen(true)}
            className="md:hidden bg-[#D4B595] text-[#1E120D] px-4 py-2 rounded-full font-bold text-xs"
          >
            Reserve
          </button>
        </div>
      </nav>

      {/* HERO SECTION WITH 7-IMAGE SLIDER BACKGROUND */}
      <section id="home" className="relative h-screen w-full overflow-hidden flex flex-col justify-between pt-20">
        <HeroBackgroundSlider />

        <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4B595]/15 border border-[#D4B595]/40 text-[#D4B595] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <Sparkles size={14} /> Bole • Addis Ababa, Ethiopia
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-[#F9F6F0] mb-6 leading-none drop-shadow-2xl">
            ADDIS ABABA'S <br />
            <span className="text-[#D4B595]">FINEST POUR.</span>
          </h1>

          <p className="text-base md:text-xl font-medium text-[#F9F6F0]/80 max-w-2xl tracking-wide mb-8 leading-relaxed">
            A premium coffeehouse experience in the heart of Bole. 
            Single-origin espresso, gourmet wraps, French pastries, and an atmosphere built for the refined.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="#menu" 
              className="bg-[#FAF6F0] text-[#1E120D] px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#D4B595] transition-all duration-300 transform hover:scale-105 shadow-xl text-center"
            >
              Explore Collection
            </a>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="border-2 border-[#D4B595] text-[#D4B595] hover:bg-[#D4B595] hover:text-[#1E120D] px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
            >
              Reserve Table
            </button>
          </div>
        </div>

        <div className="relative z-10 flex justify-center pb-8 animate-bounce">
          <a href="#menu" aria-label="Scroll to menu">
            <ChevronDown className="text-[#D4B595]" size={32} />
          </a>
        </div>
      </section>

      {/* FEATURED STATS / HIGHLIGHTS */}
      <section className="bg-[#18110D] border-y border-white/10 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-black text-[#D4B595]">95+</div>
            <div className="text-xs uppercase tracking-widest text-[#F9F6F0]/60 mt-1 font-semibold">Artisan Menu Items</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-[#D4B595]">100%</div>
            <div className="text-xs uppercase tracking-widest text-[#F9F6F0]/60 mt-1 font-semibold">Highland Ethiopian Beans</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-[#D4B595]">BOLE</div>
            <div className="text-xs uppercase tracking-widest text-[#F9F6F0]/60 mt-1 font-semibold">Prime Location</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-black text-[#D4B595]">0%</div>
            <div className="text-xs uppercase tracking-widest text-[#F9F6F0]/60 mt-1 font-semibold">Alcohol - Pure Cafe</div>
          </div>
        </div>
      </section>

      {/* 3D MENU SECTION */}
      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#D4B595] mb-2 flex items-center gap-2">
              <Coffee size={16} /> Handcrafted Offerings
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-[#F9F6F0]">
              The Collection
            </h2>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 95 menu items..."
              className="w-full bg-[#1C140F] border border-white/10 rounded-full pl-11 pr-4 py-3 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4B595] transition-colors"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Glassy Category Tabs with Left & Right Navigation Arrows */}
        {!searchQuery && (
          <div className="flex items-center gap-2 mb-12 relative">
            <button
              onClick={() => {
                if (categoryScrollRef.current) {
                  categoryScrollRef.current.scrollBy({ left: -220, behavior: 'smooth' });
                }
                const currentIndex = menuData.findIndex(c => c.category === activeCategory);
                if (currentIndex > 0) {
                  setActiveCategory(menuData[currentIndex - 1].category);
                }
              }}
              aria-label="Previous Category"
              className="flex-shrink-0 w-11 h-11 rounded-full bg-[#18110D] border border-white/10 hover:border-[#D4B595] text-[#D4B595] hover:bg-[#D4B595] hover:text-[#1E120D] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
              title="Previous Category"
            >
              <ChevronLeft size={22} />
            </button>

            <div 
              ref={categoryScrollRef}
              className="flex overflow-x-auto gap-3 py-2 hide-scrollbar scroll-smooth flex-grow"
            >
              {menuData.map((cat) => (
                <button
                  key={cat.category}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`whitespace-nowrap px-6 py-3 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider transition-all duration-300 border flex items-center gap-2 cursor-pointer flex-shrink-0 ${
                    activeCategory === cat.category 
                      ? 'bg-[#D4B595] text-[#1E120D] border-[#D4B595] shadow-[0_0_20px_rgba(212,181,149,0.3)] scale-105' 
                      : 'bg-[#18110D] text-[#F9F6F0]/70 border-white/10 hover:border-[#D4B595]/50 hover:text-[#F9F6F0]'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.category}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${activeCategory === cat.category ? 'bg-[#1E120D] text-[#D4B595]' : 'bg-white/10 text-white/50'}`}>
                    {cat.items.length}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                if (categoryScrollRef.current) {
                  categoryScrollRef.current.scrollBy({ left: 220, behavior: 'smooth' });
                }
                const currentIndex = menuData.findIndex(c => c.category === activeCategory);
                if (currentIndex < menuData.length - 1) {
                  setActiveCategory(menuData[currentIndex + 1].category);
                }
              }}
              aria-label="Next Category"
              className="flex-shrink-0 w-11 h-11 rounded-full bg-[#18110D] border border-white/10 hover:border-[#D4B595] text-[#D4B595] hover:bg-[#D4B595] hover:text-[#1E120D] flex items-center justify-center transition-all cursor-pointer shadow-lg active:scale-95"
              title="Next Category"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        )}

        {/* Dynamic Category Hero Banner */}
        {!searchQuery && (
          <div className="relative h-48 md:h-72 w-full overflow-hidden rounded-3xl mb-12 border border-white/10 group shadow-2xl">
            <img 
              src={currentCategoryData.headerImage} 
              alt={currentCategoryData.category} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110A07] via-black/40 to-transparent flex flex-col justify-end p-8">
              <span className="text-3xl mb-2">{currentCategoryData.icon}</span>
              <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
                {currentCategoryData.category}
              </h3>
              <p className="text-xs md:text-sm text-[#D4B595] font-semibold mt-1">
                Showing {currentCategoryData.items.length} artisanal options
              </p>
            </div>
          </div>
        )}

        {/* 3D Interactive Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <MenuItemCard 
                key={item.id} 
                item={item} 
                onSelect={(selected) => setSelectedItem(selected)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#18110D] rounded-2xl border border-white/10">
            <Coffee size={48} className="mx-auto text-[#D4B595] mb-4 opacity-50" />
            <h4 className="text-xl font-bold mb-2">No menu items found</h4>
            <p className="text-sm text-white/60 mb-6">Try searching for another term or browse categories above.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="bg-[#D4B595] text-[#1E120D] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* ABOUT / STORY SECTION */}
      <section id="about" className="py-24 bg-[#18110D] border-y border-white/10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#D4B595] mb-3">Our Passion</div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 leading-tight">
              Crafted for Perfection. Sourced with Passion.
            </h2>
            <p className="text-sm md:text-base text-[#F9F6F0]/80 leading-relaxed mb-6">
              Located in the vibrant center of Bole, Addis Ababa, The Coffee Collection brings together the rich heritage of Ethiopian coffee roasting with modern, high-precision barista craft.
            </p>
            <p className="text-sm md:text-base text-[#F9F6F0]/80 leading-relaxed mb-8">
              From signature single-origin pours to savory shakshuka, fresh flaky croissants, and hand-stretched pizzas, every item on our menu is prepared using the finest local and imported ingredients.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-[#D4B595] pl-4">
                <div className="text-lg font-black text-[#F9F6F0]">Highland Single-Origin</div>
                <div className="text-xs text-white/60">Sidama, Yirgacheffe & Guji blends</div>
              </div>
              <div className="border-l-2 border-[#D4B595] pl-4">
                <div className="text-lg font-black text-[#F9F6F0]">Daily Oven Bakes</div>
                <div className="text-xs text-white/60">Pastries, cakes & artisanal pizzas</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <About3DCard />
          </div>
        </div>
      </section>

      {/* LOCATION & HOURS SECTION */}
      <section id="location" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 bg-[#1C140F] p-8 md:p-14 rounded-3xl border border-[#D4B595]/30 shadow-2xl">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#D4B595] mb-2">Visit Our Shop</div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-8">
              Bole Location
            </h2>

            <div className="space-y-6 text-sm font-medium text-[#F9F6F0]/90">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4B595]/10 border border-[#D4B595]/30 flex items-center justify-center text-[#D4B595] flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="font-bold text-base text-[#D4B595]">Address</div>
                  <p className="mt-1 leading-relaxed text-white/80">
                    Edna Mall, In front of Kaleb Hotel<br />
                    Near Bole Medhanialem (Next to SAS Pharmacy)<br />
                    Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4B595]/10 border border-[#D4B595]/30 flex items-center justify-center text-[#D4B595] flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="font-bold text-base text-[#D4B595]">Phone & Orders</div>
                  <a href="tel:+251909082208" className="mt-1 block text-white hover:text-[#D4B595] transition-colors font-bold text-base">
                    +251 90 908 2208
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D4B595]/10 border border-[#D4B595]/30 flex items-center justify-center text-[#D4B595] flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="font-bold text-base text-[#D4B595]">Opening Hours</div>
                  <p className="mt-1 text-white/80">Monday – Sunday: 7:00 AM – 11:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap gap-4">
              <button 
                onClick={() => setIsBookingOpen(true)}
                className="bg-[#D4B595] text-[#1E120D] px-8 py-3.5 rounded-full font-black uppercase text-xs tracking-widest hover:bg-[#F9F6F0] transition-colors shadow-lg"
              >
                Reserve Table via WhatsApp
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#110A07] p-8 rounded-2xl border border-white/10">
            <div>
              <h3 className="text-xl font-black uppercase tracking-wider mb-4 text-[#D4B595]">Connect With Us</h3>
              <p className="text-xs text-white/70 mb-8 leading-relaxed">
                Follow our daily coffee stories, new menu updates, and special seasonal offerings on Instagram.
              </p>

              <a 
                href="https://instagram.com/thecoffeecollection_addis" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-[#1C140F] border border-[#D4B595]/40 text-[#F9F6F0] px-6 py-4 rounded-xl hover:bg-[#D4B595] hover:text-[#1E120D] transition-all font-bold text-sm w-full"
              >
                <Instagram size={20} />
                <span>@thecoffeecollection_addis</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="text-xs text-[#D4B595] font-bold uppercase tracking-widest mb-2">Direct WhatsApp</div>
              <div className="text-xs text-white/60">Fast reservations and takeout ordering available via WhatsApp (+251 90 908 2208).</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0A0503] border-t border-white/10 py-12 px-6 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#18110D] border border-[#D4B595]/30 flex items-center justify-center text-xl text-[#D4B595] mb-4">
            ☕
          </div>
          <div className="text-lg font-black tracking-tighter uppercase mb-1">The Coffee Collection</div>
          <div className="text-xs text-[#D4B595] uppercase tracking-widest mb-6">Edna Mall, Bole • Addis Ababa</div>
          <p className="text-xs text-white/40">© 2026 The Coffee Collection Addis. All rights reserved.</p>
        </div>
      </footer>

      {/* ITEM DETAIL MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#18110D] text-[#F9F6F0] w-full max-w-lg rounded-3xl overflow-hidden relative shadow-2xl border border-[#D4B595]/30 animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="h-64 w-full bg-black relative">
              <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18110D] via-transparent to-transparent"></div>
            </div>

            <div className="p-8 -mt-6 relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">{selectedItem.name}</h3>
                  {selectedItem.tags && selectedItem.tags.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {selectedItem.tags.map((t, idx) => (
                        <span key={idx} className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#D4B595]/15 text-[#D4B595] border border-[#D4B595]/30">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-2xl font-black text-[#D4B595]">{selectedItem.price} ETB</span>
              </div>

              <p className="text-sm text-white/80 leading-relaxed mb-8">
                {selectedItem.desc || "Prepared fresh to order in our Bole coffeehouse."}
              </p>

              <button 
                onClick={() => {
                  setSelectedItem(null);
                  setIsBookingOpen(true);
                }}
                className="w-full bg-[#D4B595] text-[#1E120D] font-extrabold uppercase tracking-widest py-4 rounded-xl hover:bg-[#F9F6F0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar size={18} /> Reserve a Table / Order Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WHATSAPP TABLE RESERVATION MODAL */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#1C140F] text-[#F9F6F0] w-full max-w-md rounded-3xl p-8 relative shadow-2xl border border-[#D4B595]/40 animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white cursor-pointer"
            >
              <X size={20} />
            </button>
            
            <div className="mb-6">
              <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4B595]">Bole Location (+251 90 908 2208)</div>
              <h3 className="text-2xl font-black uppercase tracking-tight mt-1">Table Reservation</h3>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Your Name</label>
                  <input 
                    required 
                    type="text" 
                    value={bookingData.name} 
                    onChange={e => setBookingData({...bookingData, name: e.target.value})} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D4B595] transition-colors text-white" 
                    placeholder="Full Name" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Phone</label>
                  <input 
                    required 
                    type="tel" 
                    value={bookingData.phone} 
                    onChange={e => setBookingData({...bookingData, phone: e.target.value})} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D4B595] transition-colors text-white" 
                    placeholder="+251 9..." 
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Date</label>
                  <input 
                    required 
                    type="date" 
                    value={bookingData.date} 
                    onChange={e => setBookingData({...bookingData, date: e.target.value})} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-xs focus:outline-none focus:border-[#D4B595] transition-colors [color-scheme:dark] text-white" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Time</label>
                  <input 
                    required 
                    type="time" 
                    value={bookingData.time} 
                    onChange={e => setBookingData({...bookingData, time: e.target.value})} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-3 text-xs focus:outline-none focus:border-[#D4B595] transition-colors [color-scheme:dark] text-white" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Guests</label>
                  <select 
                    value={bookingData.guests}
                    onChange={e => setBookingData({...bookingData, guests: e.target.value})}
                    className="w-full bg-[#110A07] border border-white/10 rounded-xl px-2 py-3 text-xs focus:outline-none focus:border-[#D4B595] transition-colors text-white"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="4">4 People</option>
                    <option value="6">6+ Group</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/60">Special Notes / Dietary Requests</label>
                <textarea 
                  value={bookingData.notes} 
                  onChange={e => setBookingData({...bookingData, notes: e.target.value})} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm h-20 resize-none focus:outline-none focus:border-[#D4B595] transition-colors text-white" 
                  placeholder="Seating preferences, special occasions..."
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#D4B595] text-[#1E120D] font-black uppercase tracking-widest py-4 rounded-xl mt-4 hover:bg-[#F9F6F0] transition-colors cursor-pointer shadow-lg"
              >
                Confirm via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
