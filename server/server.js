import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database for Users
let users = [
  {
    id: 'user-bujanooru-1',
    name: 'Bujanooru Reddy',
    email: 'bujanooru@restaurant.com',
    role: 'Founder & Master Chef',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80',
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'user-narasimha-2',
    name: 'Narasimha Reddy',
    email: 'narasimhareddy@restaurant.com',
    role: 'VIP Patron of Honor',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    createdAt: '2026-01-05T00:00:00.000Z'
  },
  {
    id: 'user-kavya-3',
    name: 'Kavya Reddy',
    email: 'kavya@restaurant.com',
    role: 'Royal Executive Patron',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: '2026-01-10T00:00:00.000Z'
  }
];

// In-Memory Database for Dishes
let dishes = [
  // 1. Royal Biryanis
  {
    id: "dish-biryani-1",
    name: "Bujanooru's Special Chicken Dum Biryani",
    category: "Royal Biryanis",
    price: 399,
    description: "Our world-renowned royal recipe: Aged fragrant long-grain basmati rice layered with succulent farm-fresh chicken, saffron milk, caramelized shallots, fresh pudina, and authentic mirchi ka salan.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 480,
    prepTime: "20-25 mins",
    calories: "680 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Aged Daawat Basmati", "Tender Chicken", "Kashmiri Saffron", "Pure Desi Ghee", "Biryani Spices", "Golden Fried Onions"]
  },
  {
    id: "dish-biryani-2",
    name: "Bujanooru's Shahi Mutton Dum Biryani",
    category: "Royal Biryanis",
    price: 549,
    description: "Tender goat meat slow-dum cooked on gentle charcoal embers for 4 hours with fragrant basmati, shahi jeera, saffron essence, and whole spices.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 360,
    prepTime: "25-30 mins",
    calories: "740 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Tender Goat Mutton", "Long Grain Rice", "Shahi Jeera", "Pure Desi Ghee", "Cardamom & Mace", "Mint Leaves"]
  },
  {
    id: "dish-biryani-3",
    name: "Royal Tiger Prawns Ghee Roast Biryani",
    category: "Royal Biryanis",
    price: 579,
    description: "Jumbo Bay of Bengal tiger prawns tossed in Mangalorean ghee roast spices, layered with royal saffron basmati and roasted cashews.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 215,
    prepTime: "20 mins",
    calories: "620 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Jumbo Tiger Prawns", "Ghee Roast Masala", "Curry Leaves", "Saffron Basmati", "Fried Cashews"]
  },
  {
    id: "dish-biryani-4",
    name: "Nizam Shahi Paneer Tikka Dum Biryani",
    category: "Royal Biryanis",
    price: 349,
    description: "Tandoor-charred malai paneer cubes infused with rich marinade, layered with aged aromatic saffron rice and dry fruit praline.",
    image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 190,
    prepTime: "18-20 mins",
    calories: "590 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Organic Malai Paneer", "Basmati Rice", "Roasted Cashews", "Kewra Water", "Mint", "Saffron"]
  },
  {
    id: "dish-biryani-5",
    name: "Hyderabadi Masaledar Egg Dum Biryani",
    category: "Royal Biryanis",
    price: 299,
    description: "Golden fried farm eggs tossed in spiced tomato-onion masala, sealed and dum-cooked with fragrant royal rice and fresh coriander.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewsCount: 140,
    prepTime: "15 mins",
    calories: "510 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: false,
    ingredients: ["Farm Eggs", "Long Grain Rice", "Crispy Onions", "Coriander", "Cinnamon", "Star Anise"]
  },

  // 2. Royal Tiffins (Dosa, Idli, Vada, Uggani & Bajji)
  {
    id: "dish-tiffin-1",
    name: "Bujanooru's Special Ghee Karam Dosa (Neyyi Dosa)",
    category: "Royal Tiffins",
    price: 139,
    description: "Crispy golden South Indian crepe smeared with fiery Rayalaseema garlic karam chutney and showered with rich melted desi ghee. Served with coconut chutney and piping hot drumstick sambar.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 390,
    prepTime: "10-12 mins",
    calories: "380 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Fermented Rice & Urad Batter", "Pure Desi Ghee", "Spicy Garlic Red Karam", "Roasted Chana Podi", "Coconut Chutney", "Drumstick Sambar"]
  },
  {
    id: "dish-tiffin-2",
    name: "Steaming Royal Thatte Idli with Desi Ghee & Podi (2 Pcs)",
    category: "Royal Tiffins",
    price: 99,
    description: "Melt-in-mouth ultra-soft steamed plate idlis drenched in pure melted desi cow ghee and coated with spiced roasted gunpowder (karam podi). Accompanied by fresh coconut and tomato-onion chutney.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 310,
    prepTime: "8-10 mins",
    calories: "260 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Stone-ground Rice & Lentil Batter", "Pure Desi Ghee", "Gunpowder Karam Podi", "Fresh Coconut Chutney", "Hot Vegetable Sambar"]
  },
  {
    id: "dish-tiffin-3",
    name: "Crispy Medu Vada Sambar Dip (2 Pcs)",
    category: "Royal Tiffins",
    price: 109,
    description: "Golden crunchy lentil donuts with fluffy soft interiors, spiced with whole peppercorns, fresh ginger, and curry leaves. Served dipped in steaming hot royal sambar with coconut chutney.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 285,
    prepTime: "10 mins",
    calories: "320 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Urad Dal Batter", "Fresh Curry Leaves", "Crushed Black Pepper", "Hing (Asafoetida)", "Drumstick Sambar", "Ginger Bits"]
  },
  {
    id: "dish-tiffin-4",
    name: "Royal Idli & Medu Vada Combo (2 Idlis + 1 Vada)",
    category: "Royal Tiffins",
    price: 129,
    description: "The timeless South Indian breakfast celebration: 2 cloud-soft steamed idlis paired with 1 golden crispy medu vada, served with hot drumstick sambar and trio of chutneys.",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 440,
    prepTime: "10 mins",
    calories: "390 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Soft Steamed Idlis", "Crispy Urad Vada", "Coconut Chutney", "Allam Ginger Pachadi", "Hot Lentil Sambar"]
  },
  {
    id: "dish-tiffin-5",
    name: "Rayalaseema Special Uggani & Mirchi Bajji Combo",
    category: "Royal Tiffins",
    price: 149,
    description: "Authentic Rayalaseema signature: Tender soaked puffed rice (Borugulu) tempered with mustard seeds, green chilies, onions, turmeric, and secret roasted gram powder (Pappula Podi), served with hot crunchy Mirchi Bajjis.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 520,
    prepTime: "12-15 mins",
    calories: "440 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Crisp Puffed Rice (Borugulu)", "Roasted Gram Pappula Podi", "Hot Mirchi Bajjis", "Lemon Juice", "Curry Leaves & Mustard Seeds", "Raw Onion Garnish"]
  },
  {
    id: "dish-tiffin-6",
    name: "Andhra Crispy Mirchi Bajji (Baggy - 4 Pcs)",
    category: "Royal Tiffins",
    price: 99,
    description: "Famous Andhra snack: Plump banana peppers stuffed with tangy ajwain (carom seed) and cumin tamarind masala, coated in seasoned besan batter and fried golden crisp. Topped with chopped raw onions and roasted peanuts.",
    image: "https://images.unsplash.com/photo-1627670381055-487000952cb0?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 380,
    prepTime: "10 mins",
    calories: "310 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: false,
    ingredients: ["Fresh Long Banana Peppers", "Tangy Ajwain-Tamarind Stuffing", "Spiced Besan Batter", "Crunchy Peanuts", "Lemon & Diced Onions"]
  },
  {
    id: "dish-tiffin-7",
    name: "Mysore Butter Masala Dosa",
    category: "Royal Tiffins",
    price: 159,
    description: "Crispy golden red crepe lined with fiery Mysore red garlic chili paste, lavish butter, and wrapped around mildly spiced potato onion sagu. Served with 3 coconut & tomato chutneys.",
    image: "https://images.unsplash.com/photo-1657196118354-f25f29fe636d?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 465,
    prepTime: "12 mins",
    calories: "420 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: false,
    ingredients: ["Crispy Rice Crepe", "Fresh Amul Butter", "Mysore Red Chili Paste", "Potato Aloo Masala", "Curry Leaves & Cashews"]
  },
  {
    id: "dish-tiffin-8",
    name: "Andhra MLA Pesarattu with Upma",
    category: "Royal Tiffins",
    price: 169,
    description: "Wholesome green moong dal crepe loaded with minced ginger, cumin seeds, and green chilies, stuffed with rich ghee rava upma. Served with authentic Andhra allam (ginger) pachadi.",
    image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 340,
    prepTime: "12-15 mins",
    calories: "410 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Whole Green Moong Dal", "Pure Desi Ghee Upma", "Finely Chopped Green Chilies", "Fresh Ginger (Allam)", "Cumin Seeds", "Allam Pachadi"]
  },
  {
    id: "dish-tiffin-9",
    name: "Ghee Cashew Rava Dosa",
    category: "Royal Tiffins",
    price: 159,
    description: "Lacy, paper-crisp semolina crepe drizzled with pure desi ghee, black peppercorns, roasted whole cashews, fresh ginger, and green chilies. Light, crunchy, and irresistible.",
    image: "https://images.unsplash.com/photo-1632104667384-06f58cb7ad44?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 290,
    prepTime: "15 mins",
    calories: "390 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Roasted Sooji Rava", "Rice Flour & Buttermilk", "Golden Fried Cashews", "Crushed Peppercorns", "Pure Desi Ghee", "Fresh Coriander"]
  },
  {
    id: "dish-tiffin-10",
    name: "Fluffy Poori with Aloo Masala Curry (3 Pcs)",
    category: "Royal Tiffins",
    price: 119,
    description: "Three hot, puffed golden pooris fried to perfection, paired with homestyle spiced potato sagu tempered with mustard, curry leaves, and green chilies. Served with mango pickle.",
    image: "https://images.unsplash.com/photo-1605719161691-5d9771fc144f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 315,
    prepTime: "10-12 mins",
    calories: "450 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Whole Wheat Flour Pooris", "Tempered Potato Curry", "Mustard & Cumin Seeds", "Curry Leaves", "Fresh Green Chilies", "South Indian Mango Pickle"]
  },

  // 3. Pizzas
  {
    id: "dish-pizza-1",
    name: "Bujanooru's Royal Paneer Tikka Pizza",
    category: "Pizzas",
    price: 380,
    description: "Hand-stretched sourdough crust loaded with tandoori malai paneer, diced bell peppers, red onions, house makhani sauce, and 100% mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 310,
    prepTime: "18 mins",
    calories: "720 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Sourdough Base", "Tandoori Paneer", "Mozzarella", "Makhani Sauce", "Capsicum", "Oregano"]
  },
  {
    id: "dish-pizza-2",
    name: "Chicken Supreme Loaded Pepperoni Pizza",
    category: "Pizzas",
    price: 440,
    description: "Generously topped with smoked barbecue chicken, crispy pepperoni slices, black olives, jalapeños, and melted golden mozzarella.",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 275,
    prepTime: "20 mins",
    calories: "810 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Wood-fired Crust", "BBQ Chicken", "Chicken Pepperoni", "Jalapenos", "Black Olives", "Mozzarella"]
  },
  {
    id: "dish-pizza-3",
    name: "Double Cheese Burst Margherita Farmhouse",
    category: "Pizzas",
    price: 349,
    description: "Classic Italian-style pizza packed with molten liquid cheese crust, San Marzano tomato puree, cherry tomatoes, fresh basil leaves, and extra virgin olive oil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 185,
    prepTime: "15 mins",
    calories: "690 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Liquid Cheese Crust", "San Marzano Tomatoes", "Fresh Basil", "Mozzarella", "Parmesan", "Olive Oil"]
  },

  // 3. Burgers
  {
    id: "dish-burger-1",
    name: "Bujanooru's Crispy Peri Peri Chicken Burger",
    category: "Burgers",
    price: 240,
    description: "Golden buttermilk-fried crunchy chicken breast dusted with fiery African peri peri spice, iceberg lettuce, pickled gherkins, and garlic aioli in toasted brioche.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 340,
    prepTime: "12 mins",
    calories: "620 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Brioche Bun", "Buttermilk Fried Chicken", "Peri Peri Seasoning", "Crunchy Lettuce", "Garlic Aioli"]
  },
  {
    id: "dish-burger-2",
    name: "Royal Double Smash Cheeseburger",
    category: "Burgers",
    price: 280,
    description: "Two juicy grilled tender patties smashed with caramelized onions, double cheddar cheese melt, secret royal burger sauce, and crisp lettuce.",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 290,
    prepTime: "15 mins",
    calories: "710 kcal",
    isVeg: false,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Sesame Bun", "Dual Smashed Patties", "Aged Cheddar", "Caramelized Onions", "House Special Sauce"]
  },
  {
    id: "dish-burger-3",
    name: "Maharaja Veggie Crunch Tower Burger",
    category: "Burgers",
    price: 199,
    description: "Crispy potato and green pea herb patty layered with creamy coleslaw, melted cheese slice, tomato rings, and tangy mint mayo in sesame brioche.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewsCount: 220,
    prepTime: "12 mins",
    calories: "530 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Potato Corn Herb Patty", "Coleslaw", "Cheese Slice", "Mint Mayo", "Toasted Sesame Bun"]
  },

  // 4. Snacks & Sides
  {
    id: "dish-snack-1",
    name: "Bujanooru's Crispy Peri Peri Masala Fries",
    category: "Snacks",
    price: 160,
    description: "Skin-on thick-cut Idaho potatoes fried golden crisp, tossed in house special chatpata peri peri spice blend, served with garlic cheese dip.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 410,
    prepTime: "10 mins",
    calories: "380 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Crispy Cut Potatoes", "Peri Peri Masala", "Himalayan Pink Salt", "Garlic Mayo Dip"]
  },
  {
    id: "dish-snack-2",
    name: "Fiery Tandoori Chicken Wings (6 Pcs)",
    category: "Snacks",
    price: 299,
    description: "Succulent chicken wings marinated in hung curd, Kashmiri red chillies, and mustard oil, charred to perfection in clay oven.",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 325,
    prepTime: "15 mins",
    calories: "490 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Fresh Chicken Wings", "Kashmiri Chilli Marinade", "Tandoor Char", "Lemon Wedges", "Mint Chutney"]
  },
  {
    id: "dish-snack-3",
    name: "Crispy Paneer Kurkure Finger Bites",
    category: "Snacks",
    price: 220,
    description: "Tender paneer fingers coated with seasoned crushed cornflakes and gram flour batter, fried until crunchy and served with sweet chilli dip.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 195,
    prepTime: "12 mins",
    calories: "410 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Malai Paneer Strips", "Crunchy Cornflake Crust", "Chaat Masala", "Sweet Chilli Sauce"]
  },
  {
    id: "dish-snack-4",
    name: "Chilli Cheese Garlic Melts (4 Slices)",
    category: "Snacks",
    price: 180,
    description: "Toasted artisanal sourdough baguettes rubbed with roasted garlic butter, topped with spicy green bird's eye chillies and molten mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewsCount: 160,
    prepTime: "10 mins",
    calories: "340 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: false,
    ingredients: ["Artisan Bread", "Roasted Garlic Butter", "Green Chillies", "Melted Mozzarella", "Oregano Flakes"]
  },

  // 5. Sea Foods
  {
    id: "dish-seafood-1",
    name: "Tandoori Silver Pomfret Fish",
    category: "Sea Foods",
    price: 649,
    description: "Whole fresh sea-caught Silver Pomfret scored and marinated with crushed carom seeds, ginger-garlic paste, hung curd, and roasted in clay oven.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 185,
    prepTime: "25 mins",
    calories: "450 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Whole Silver Pomfret", "Carom Seeds (Ajwain)", "Hung Curd", "Mustard Oil", "Fresh Lime"]
  },
  {
    id: "dish-seafood-2",
    name: "Malabar Coconut Fish Curry",
    category: "Sea Foods",
    price: 499,
    description: "Surmai fish steaks simmered slowly in freshly pressed coconut milk, raw mango slices, shallots, curry leaves, and Kodampuli kokum.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 140,
    prepTime: "20 mins",
    calories: "410 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: false,
    ingredients: ["Fresh Surmai / Kingfish", "Coconut Milk", "Raw Mango", "Curry Leaves", "Kokum", "Coconut Oil"]
  },
  {
    id: "dish-seafood-3",
    name: "Golden Butter Garlic Prawns",
    category: "Sea Foods",
    price: 520,
    description: "Plump peeled Bay prawns sautéed in rich French butter, freshly cracked black pepper, golden slivers of garlic, and a splash of white grape reduction.",
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 220,
    prepTime: "15 mins",
    calories: "380 kcal",
    isVeg: false,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Bay Prawns", "Golden Garlic", "Amul Butter", "Cracked Pepper", "Coriander Chives"]
  },

  // 6. Veg Delicacies
  {
    id: "dish-veg-1",
    name: "Paneer Tikka Royale",
    category: "Veg Delicacies",
    price: 320,
    description: "Cubes of creamy cottage cheese marinated in hung yogurt, aromatic spices, and cooked to smoky perfection with bell peppers in a tandoor.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 310,
    prepTime: "15 mins",
    calories: "420 kcal",
    isVeg: true,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Cottage Cheese", "Hung Yogurt", "Kashmiri Chili", "Bell Peppers", "Chaat Masala"]
  },
  {
    id: "dish-veg-2",
    name: "Dal Makhani Royal Handi",
    category: "Veg Delicacies",
    price: 290,
    description: "Black lentils slow-cooked overnight with vine-ripened tomatoes, organic butter, and sweet cream for a velvety rich culinary experience.",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewsCount: 260,
    prepTime: "15 mins",
    calories: "450 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: false,
    ingredients: ["Black Urad Dal", "Dairy Cream", "Amul Butter", "Kashmiri Chili", "Fenugreek Leaves"]
  },

  // 7. Non-Veg Specialties
  {
    id: "dish-nonveg-1",
    name: "Murgh Makhani (Butter Chicken)",
    category: "Non-Veg Specialties",
    price: 420,
    description: "Tender tandoor-roasted chicken simmered in an indulgent satin sauce of plum tomatoes, churned butter, and fragrant dried fenugreek leaves.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 520,
    prepTime: "20 mins",
    calories: "620 kcal",
    isVeg: false,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Tandoori Chicken", "Tomato Puree", "White Butter", "Kasuri Methi", "Fresh Cream"]
  },
  {
    id: "dish-nonveg-2",
    name: "Royal Tandoori Chicken Feast (Full)",
    category: "Non-Veg Specialties",
    price: 499,
    description: "Full spring chicken marinated twice with Deggi mirch, ginger-garlic essence, crushed mace, and roasted over natural charcoal embers.",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 380,
    prepTime: "25 mins",
    calories: "780 kcal",
    isVeg: false,
    isSpicy: true,
    isChefSpecial: true,
    ingredients: ["Whole Chicken", "Deggi Mirch", "Hung Curd", "Garam Masala", "Chaat Seasoning"]
  },

  // 8. Desserts & Drinks
  {
    id: "dish-dessert-1",
    name: "Royal Shahi Tukda Gold Leaf",
    category: "Desserts & Drinks",
    price: 240,
    description: "Crispy ghee-fried bread pillows soaked in saffron syrup, bathed with thick rabdi, roasted almonds, and garnished with 24k edible gold leaf.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviewsCount: 290,
    prepTime: "12 mins",
    calories: "480 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Artisan Bread", "Pure Desi Ghee", "Kashmiri Saffron Rabdi", "Pistachios", "Edible Gold Leaf"]
  },
  {
    id: "dish-drink-1",
    name: "Bujanooru's Mango Malai Lassi",
    category: "Desserts & Drinks",
    price: 160,
    description: "Thick hand-churned Alphonso mango pulp blended with rich creamy curd, topped with malai cream and roasted pistachios.",
    image: "https://images.unsplash.com/photo-1579954115563-e72bf1381629?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewsCount: 410,
    prepTime: "5 mins",
    calories: "280 kcal",
    isVeg: true,
    isSpicy: false,
    isChefSpecial: true,
    ingredients: ["Alphonso Mango Pulp", "Cultured Yogurt", "Heavy Cream", "Saffron", "Crushed Pistachio"]
  }
];

let orders = [];
let reservations = [];
let sseClients = [];

// Helper: Broadcast SSE event to all connected clients
function broadcastEvent(type, data) {
  const payload = JSON.stringify({ type, data, timestamp: new Date().toISOString() });
  sseClients.forEach(client => {
    client.res.write(`data: ${payload}\n\n`);
  });
}

// ==========================================
// API ROUTES
// ==========================================

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    restaurant: "Bujanooru's Family Restaurant",
    status: 'online',
    activeClients: sseClients.length,
    dishesCount: dishes.length,
    usersCount: users.length,
    ordersCount: orders.length,
    timestamp: new Date().toISOString()
  });
});

// Real-Time Server-Sent Events (SSE) Stream
app.get('/api/events', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const clientId = Date.now();
  const newClient = { id: clientId, res };
  sseClients.push(newClient);

  const welcomePayload = JSON.stringify({
    type: 'connected',
    data: {
      message: "Connected to Bujanooru's Family Restaurant live kitchen stream",
      clientId,
      activeClients: sseClients.length
    }
  });
  res.write(`data: ${welcomePayload}\n\n`);

  req.on('close', () => {
    sseClients = sseClients.filter(c => c.id !== clientId);
  });
});

// Users Management (Register, Login, Members Count)
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    count: users.length,
    totalMembers: users.length + 128, // dynamic members baseline
    users: users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role, avatar: u.avatar }))
  });
});

app.post('/api/users/register', (req, res) => {
  const { name, email, password, phone, role } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and email are required' });
  }

  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.json({ success: true, user: existing, isExisting: true });
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    phone: phone || '+91 8247804969',
    role: role || 'Valued Family Member & Foodie',
    avatar: `https://images.unsplash.com/photo-${1534528741775 + (users.length % 5)}?auto=format&fit=crop&w=200&q=80`,
    createdAt: new Date().toISOString()
  };

  users.unshift(newUser);
  broadcastEvent('user_registered', { name: newUser.name, count: users.length });

  res.status(201).json({ success: true, user: newUser });
});

// Dishes
app.get('/api/dishes', (req, res) => {
  res.json({ success: true, dishes });
});

app.post('/api/dishes', (req, res) => {
  const dish = req.body;
  if (!dish.name || !dish.price) {
    return res.status(400).json({ success: false, error: 'Name and price are required' });
  }

  const newDish = {
    ...dish,
    id: dish.id || `dish-${Date.now()}`,
    price: parseFloat(dish.price),
    rating: dish.rating || 5.0,
    reviewsCount: dish.reviewsCount || 1,
    createdAt: new Date().toISOString()
  };

  dishes.unshift(newDish);
  broadcastEvent('dish_added', newDish);

  res.status(201).json({ success: true, dish: newDish });
});

// Orders
app.get('/api/orders', (req, res) => {
  res.json({ success: true, orders });
});

app.post('/api/orders', (req, res) => {
  const orderData = req.body;
  if (!orderData.items || orderData.items.length === 0) {
    return res.status(400).json({ success: false, error: 'Order must contain items' });
  }

  const newOrder = {
    ...orderData,
    orderId: orderData.orderId || `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
    status: '🍳 Kitchen Preparing',
    createdAt: new Date().toISOString()
  };

  orders.unshift(newOrder);
  broadcastEvent('order_placed', newOrder);

  // Simulate Real-Time Order Lifecycle Updates via Server Timer
  setTimeout(() => {
    newOrder.status = '🔥 Sizzling & Plating';
    broadcastEvent('order_status_update', { orderId: newOrder.orderId, status: newOrder.status });
  }, 10000);

  setTimeout(() => {
    newOrder.status = newOrder.serviceType === 'dine-in' ? '🍽️ Served at Table 4' : '🛵 Out for Delivery';
    broadcastEvent('order_status_update', { orderId: newOrder.orderId, status: newOrder.status });
  }, 22000);

  res.status(201).json({ success: true, order: newOrder });
});

// Reservations
app.get('/api/reservations', (req, res) => {
  res.json({ success: true, reservations });
});

app.post('/api/reservations', (req, res) => {
  const resData = req.body;
  const newReservation = {
    ...resData,
    id: `RES-${Date.now()}`,
    restaurant: "Bujanooru's Family Restaurant",
    status: "Confirmed Priority Seating",
    createdAt: new Date().toISOString()
  };

  reservations.unshift(newReservation);
  broadcastEvent('reservation_created', newReservation);

  res.status(201).json({ success: true, reservation: newReservation });
});

// Test Real-Time Broadcast Endpoint for Immediate Verification
app.post('/api/events/test', (req, res) => {
  broadcastEvent('test_ping', {
    message: "⚡ Real-Time Verified: Live Server-Sent Events (SSE) from Bujanooru's Kitchen!",
    timestamp: new Date().toLocaleTimeString(),
    connectedClients: sseClients.length
  });
  res.json({ success: true, clients: sseClients.length });
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Bujanooru's Family Restaurant API Server running on port ${PORT}`);
  console.log(`📡 Real-Time SSE Endpoint live at http://127.0.0.1:${PORT}/api/events`);
});
