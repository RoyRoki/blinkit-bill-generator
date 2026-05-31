export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  variants: { weight: string; mrp: number }[];
}

export const PRODUCTS: Product[] = [
  // Dairy
  { id: 1,   name: "Amul Taaza Toned Milk",            brand: "Amul",         category: "Dairy",        variants: [{ weight: "500 ml", mrp: 28  }, { weight: "1 L",   mrp: 54  }, { weight: "2 L",   mrp: 106 }] },
  { id: 2,   name: "Amul Pasteurised Butter",          brand: "Amul",         category: "Dairy",        variants: [{ weight: "100 g",  mrp: 55  }, { weight: "500 g", mrp: 275 }] },
  { id: 3,   name: "Amul Gold Full Cream Milk",        brand: "Amul",         category: "Dairy",        variants: [{ weight: "500 ml", mrp: 32  }, { weight: "1 L",   mrp: 62  }] },
  { id: 4,   name: "Mother Dairy Toned Milk",          brand: "Mother Dairy", category: "Dairy",        variants: [{ weight: "500 ml", mrp: 26  }, { weight: "1 L",   mrp: 50  }] },
  { id: 5,   name: "Amul Mozzarella Cheese",           brand: "Amul",         category: "Dairy",        variants: [{ weight: "200 g",  mrp: 120 }, { weight: "400 g", mrp: 230 }] },
  { id: 6,   name: "Britannia Cheese Slices",          brand: "Britannia",    category: "Dairy",        variants: [{ weight: "100 g",  mrp: 80  }, { weight: "200 g", mrp: 155 }] },
  { id: 7,   name: "Amul Curd",                        brand: "Amul",         category: "Dairy",        variants: [{ weight: "200 g",  mrp: 25  }, { weight: "400 g", mrp: 48  }, { weight: "1 kg",  mrp: 108 }] },
  { id: 8,   name: "Nestlé Everyday Dairy Whitener",   brand: "Nestlé",       category: "Dairy",        variants: [{ weight: "200 g",  mrp: 110 }, { weight: "400 g", mrp: 215 }] },
  { id: 9,   name: "Yakult Probiotic Drink",           brand: "Yakult",       category: "Dairy",        variants: [{ weight: "5 bottles", mrp: 85 }, { weight: "10 bottles", mrp: 165 }] },
  { id: 10,  name: "Epigamia Greek Yogurt Blueberry",  brand: "Epigamia",     category: "Dairy",        variants: [{ weight: "90 g",   mrp: 60  }, { weight: "4 pack", mrp: 225 }] },
  { id: 11,  name: "Amul Shrikhand Mango",             brand: "Amul",         category: "Dairy",        variants: [{ weight: "100 g",  mrp: 50  }, { weight: "500 g", mrp: 215 }] },

  // Cereals & Breakfast
  { id: 12,  name: "Nestlé Koko Krunch Breakfast Cereal", brand: "Nestlé",    category: "Cereals",      variants: [{ weight: "375 g",  mrp: 199 }, { weight: "700 g", mrp: 350 }] },
  { id: 13,  name: "Kellogg's Corn Flakes",            brand: "Kellogg's",    category: "Cereals",      variants: [{ weight: "250 g",  mrp: 115 }, { weight: "475 g", mrp: 210 }, { weight: "875 g", mrp: 380 }] },
  { id: 14,  name: "Quaker Oats",                      brand: "Quaker",       category: "Cereals",      variants: [{ weight: "500 g",  mrp: 110 }, { weight: "1 kg",  mrp: 205 }, { weight: "2 kg",  mrp: 390 }] },
  { id: 15,  name: "Saffola Oats",                     brand: "Saffola",      category: "Cereals",      variants: [{ weight: "400 g",  mrp: 99  }, { weight: "1 kg",  mrp: 220 }] },
  { id: 16,  name: "Muesli Fruit & Nut",               brand: "Kellogg's",    category: "Cereals",      variants: [{ weight: "500 g",  mrp: 280 }, { weight: "1 kg",  mrp: 530 }] },

  // Snacks & Chips
  { id: 17,  name: "Lay's India's Magic Masala",       brand: "Lay's",        category: "Snacks",       variants: [{ weight: "26 g",   mrp: 10  }, { weight: "40 g",  mrp: 20  }, { weight: "73 g",  mrp: 35  }] },
  { id: 18,  name: "Lay's American Style Cream & Onion Chips", brand: "Lay's", category: "Snacks",      variants: [{ weight: "26 g",   mrp: 10  }, { weight: "52 g",  mrp: 20  }, { weight: "73 g",  mrp: 35  }] },
  { id: 19,  name: "Kurkure Masala Munch",             brand: "Kurkure",      category: "Snacks",       variants: [{ weight: "45 g",   mrp: 20  }, { weight: "90 g",  mrp: 38  }] },
  { id: 20,  name: "Pringles Original",                brand: "Pringles",     category: "Snacks",       variants: [{ weight: "107 g",  mrp: 175 }, { weight: "165 g", mrp: 260 }] },
  { id: 21,  name: "Haldiram's Aloo Bhujia",           brand: "Haldiram's",   category: "Snacks",       variants: [{ weight: "150 g",  mrp: 60  }, { weight: "400 g", mrp: 145 }] },
  { id: 22,  name: "Haldiram's Moong Dal",             brand: "Haldiram's",   category: "Snacks",       variants: [{ weight: "200 g",  mrp: 70  }, { weight: "400 g", mrp: 130 }] },
  { id: 23,  name: "Doritos Nacho Cheese Chips",       brand: "Doritos",      category: "Snacks",       variants: [{ weight: "36 g",   mrp: 30  }, { weight: "133 g", mrp: 95  }] },
  { id: 24,  name: "Bingo Mad Angles Achaari Masti",   brand: "Bingo",        category: "Snacks",       variants: [{ weight: "38 g",   mrp: 20  }, { weight: "160 g", mrp: 75  }] },
  { id: 25,  name: "Too Yumm Multigrain Chips",        brand: "Too Yumm",     category: "Snacks",       variants: [{ weight: "55 g",   mrp: 30  }, { weight: "140 g", mrp: 70  }] },
  { id: 26,  name: "Act II Popcorn Chicago Style",     brand: "Act II",       category: "Snacks",       variants: [{ weight: "45 g",   mrp: 20  }, { weight: "130 g", mrp: 50  }] },

  // Biscuits & Cookies
  { id: 27,  name: "Parle-G Original Gluco Biscuits",  brand: "Parle",        category: "Biscuits",     variants: [{ weight: "200 g",  mrp: 20  }, { weight: "800 g", mrp: 50  }, { weight: "1 kg",  mrp: 65  }] },
  { id: 28,  name: "Oreo Chocolate Sandwich Cookies",  brand: "Oreo",         category: "Biscuits",     variants: [{ weight: "120 g",  mrp: 50  }, { weight: "300 g", mrp: 115 }] },
  { id: 29,  name: "Good Day Cashew Biscuits",         brand: "Britannia",    category: "Biscuits",     variants: [{ weight: "100 g",  mrp: 35  }, { weight: "200 g", mrp: 65  }] },
  { id: 30,  name: "Hide & Seek Chocolate Chip Cookies", brand: "Parle",      category: "Biscuits",     variants: [{ weight: "100 g",  mrp: 30  }, { weight: "300 g", mrp: 85  }] },
  { id: 31,  name: "Sunfeast Dark Fantasy Choco Fills", brand: "Sunfeast",    category: "Biscuits",     variants: [{ weight: "75 g",   mrp: 30  }, { weight: "300 g", mrp: 110 }] },
  { id: 32,  name: "Britannia NutriChoice Digestive",  brand: "Britannia",    category: "Biscuits",     variants: [{ weight: "100 g",  mrp: 35  }, { weight: "400 g", mrp: 130 }] },
  { id: 33,  name: "Britannia Bourbon Biscuits",       brand: "Britannia",    category: "Biscuits",     variants: [{ weight: "100 g",  mrp: 25  }, { weight: "600 g", mrp: 135 }] },

  // Chocolates
  { id: 34,  name: "Cadbury Dairy Milk Chocolate",     brand: "Cadbury",      category: "Chocolates",   variants: [{ weight: "40 g",   mrp: 50  }, { weight: "120 g", mrp: 120 }, { weight: "200 g", mrp: 195 }] },
  { id: 35,  name: "KitKat 4 Finger Chocolate Bar",    brand: "Nestlé",       category: "Chocolates",   variants: [{ weight: "41.5 g", mrp: 50  }, { weight: "120 g", mrp: 150 }] },
  { id: 36,  name: "5 Star Chocolate Bar",             brand: "Cadbury",      category: "Chocolates",   variants: [{ weight: "40 g",   mrp: 20  }, { weight: "94 g",  mrp: 50  }] },
  { id: 37,  name: "Snickers Chocolate Bar",           brand: "Mars",         category: "Chocolates",   variants: [{ weight: "50 g",   mrp: 50  }, { weight: "100 g", mrp: 95  }] },
  { id: 38,  name: "Cadbury Bournville Dark Chocolate", brand: "Cadbury",     category: "Chocolates",   variants: [{ weight: "80 g",   mrp: 80  }, { weight: "160 g", mrp: 155 }] },

  // Beverages
  { id: 39,  name: "Tropicana 100% Orange Juice",      brand: "Tropicana",    category: "Beverages",    variants: [{ weight: "1 L",    mrp: 150 }, { weight: "1.8 L", mrp: 260 }] },
  { id: 40,  name: "Real Fruit Power Mango Juice",     brand: "Real",         category: "Beverages",    variants: [{ weight: "1 L",    mrp: 120 }, { weight: "1.2 L", mrp: 140 }] },
  { id: 41,  name: "Coca-Cola",                        brand: "Coca-Cola",    category: "Beverages",    variants: [{ weight: "300 ml", mrp: 40  }, { weight: "600 ml", mrp: 45 }, { weight: "2 L",   mrp: 95  }] },
  { id: 42,  name: "Pepsi",                            brand: "PepsiCo",      category: "Beverages",    variants: [{ weight: "250 ml", mrp: 20  }, { weight: "600 ml", mrp: 45 }, { weight: "2 L",   mrp: 90  }] },
  { id: 43,  name: "7UP Lemon Lime",                   brand: "7UP",          category: "Beverages",    variants: [{ weight: "250 ml", mrp: 20  }, { weight: "600 ml", mrp: 40  }] },
  { id: 44,  name: "Bisleri Mineral Water",            brand: "Bisleri",      category: "Beverages",    variants: [{ weight: "500 ml", mrp: 20  }, { weight: "1 L",   mrp: 20  }, { weight: "2 L",   mrp: 45  }] },
  { id: 45,  name: "Red Bull Energy Drink",            brand: "Red Bull",     category: "Beverages",    variants: [{ weight: "250 ml", mrp: 110 }, { weight: "355 ml", mrp: 165 }] },
  { id: 46,  name: "Nescafé Classic Coffee",           brand: "Nescafé",      category: "Beverages",    variants: [{ weight: "50 g",   mrp: 110 }, { weight: "100 g", mrp: 210 }] },
  { id: 47,  name: "Bru Gold Coffee",                  brand: "Bru",          category: "Beverages",    variants: [{ weight: "50 g",   mrp: 125 }, { weight: "100 g", mrp: 235 }] },
  { id: 48,  name: "Lipton Green Tea",                 brand: "Lipton",       category: "Beverages",    variants: [{ weight: "25 bags", mrp: 85 }, { weight: "50 bags", mrp: 160 }] },

  // Noodles & Pasta
  { id: 49,  name: "Maggi Pazzta Cheese Macaroni",     brand: "Maggi",        category: "Noodles",      variants: [{ weight: "64 g",   mrp: 25  }, { weight: "150 g", mrp: 55  }] },
  { id: 50,  name: "Maggi 2-Minute Masala Noodles",    brand: "Maggi",        category: "Noodles",      variants: [{ weight: "70 g",   mrp: 14  }, { weight: "280 g", mrp: 55  }, { weight: "560 g", mrp: 105 }] },
  { id: 51,  name: "Yippee Noodles Magic Masala",      brand: "Sunfeast",     category: "Noodles",      variants: [{ weight: "70 g",   mrp: 15  }, { weight: "280 g", mrp: 57  }] },

  // Oil & Ghee
  { id: 52,  name: "Fortune Kachi Ghani Pure Mustard Oil", brand: "Fortune",  category: "Oil",          variants: [{ weight: "1 L",    mrp: 140 }, { weight: "2 L",   mrp: 275 }, { weight: "5 L",   mrp: 650 }] },
  { id: 53,  name: "Saffola Total Oil",                brand: "Saffola",      category: "Oil",          variants: [{ weight: "1 L",    mrp: 199 }, { weight: "2 L",   mrp: 390 }] },
  { id: 54,  name: "Amul Pure Ghee",                   brand: "Amul",         category: "Oil",          variants: [{ weight: "500 ml", mrp: 280 }, { weight: "1 L",   mrp: 550 }] },
  { id: 55,  name: "Fortune Sunflower Oil",            brand: "Fortune",      category: "Oil",          variants: [{ weight: "1 L",    mrp: 130 }, { weight: "2 L",   mrp: 255 }, { weight: "5 L",   mrp: 600 }] },

  // Spices
  { id: 56,  name: "MDH Garam Masala",                 brand: "MDH",          category: "Spices",       variants: [{ weight: "100 g",  mrp: 65  }, { weight: "500 g", mrp: 295 }] },
  { id: 57,  name: "Everest Chilli Powder",            brand: "Everest",      category: "Spices",       variants: [{ weight: "100 g",  mrp: 48  }, { weight: "500 g", mrp: 215 }] },
  { id: 58,  name: "MDH Chole Masala",                 brand: "MDH",          category: "Spices",       variants: [{ weight: "100 g",  mrp: 55  }, { weight: "500 g", mrp: 250 }] },
  { id: 59,  name: "Badshah Pav Bhaji Masala",         brand: "Badshah",      category: "Spices",       variants: [{ weight: "100 g",  mrp: 50  }, { weight: "500 g", mrp: 220 }] },
  { id: 60,  name: "Catch Turmeric Powder",            brand: "Catch",        category: "Spices",       variants: [{ weight: "100 g",  mrp: 35  }, { weight: "500 g", mrp: 155 }] },

  // Rice
  { id: 61,  name: "India Gate Basmati Rice",          brand: "India Gate",   category: "Rice",         variants: [{ weight: "1 kg",   mrp: 120 }, { weight: "5 kg",  mrp: 575 }, { weight: "10 kg", mrp: 1100 }] },
  { id: 62,  name: "Daawat Extra Long Basmati Rice",   brand: "Daawat",       category: "Rice",         variants: [{ weight: "1 kg",   mrp: 130 }, { weight: "5 kg",  mrp: 620 }] },

  // Atta
  { id: 63,  name: "Aashirvaad Atta",                  brand: "Aashirvaad",   category: "Atta",         variants: [{ weight: "1 kg",   mrp: 60  }, { weight: "5 kg",  mrp: 280 }, { weight: "10 kg", mrp: 545 }] },
  { id: 64,  name: "Fortune Chakki Fresh Atta",        brand: "Fortune",      category: "Atta",         variants: [{ weight: "5 kg",   mrp: 265 }, { weight: "10 kg", mrp: 520 }] },

  // Dal & Pulses
  { id: 65,  name: "Tata Sampann Chana Dal",           brand: "Tata Sampann", category: "Dal",          variants: [{ weight: "500 g",  mrp: 85  }, { weight: "1 kg",  mrp: 165 }] },
  { id: 66,  name: "Tata Sampann Toor Dal",            brand: "Tata Sampann", category: "Dal",          variants: [{ weight: "500 g",  mrp: 95  }, { weight: "1 kg",  mrp: 185 }] },
  { id: 67,  name: "Tata Sampann Moong Dal",           brand: "Tata Sampann", category: "Dal",          variants: [{ weight: "500 g",  mrp: 90  }, { weight: "1 kg",  mrp: 175 }] },

  // Personal Care
  { id: 68,  name: "Dove Moisturising Body Wash",      brand: "Dove",         category: "Personal Care", variants: [{ weight: "190 ml", mrp: 195 }, { weight: "550 ml", mrp: 440 }] },
  { id: 69,  name: "Head & Shoulders Anti-Dandruff Shampoo", brand: "H&S",    category: "Personal Care", variants: [{ weight: "180 ml", mrp: 165 }, { weight: "340 ml", mrp: 295 }] },
  { id: 70,  name: "Pantene Silky Smooth Shampoo",     brand: "Pantene",      category: "Personal Care", variants: [{ weight: "180 ml", mrp: 175 }, { weight: "340 ml", mrp: 305 }] },
  { id: 71,  name: "Lifebuoy Total 10 Handwash",       brand: "Lifebuoy",     category: "Personal Care", variants: [{ weight: "190 ml", mrp: 70  }, { weight: "400 ml", mrp: 120 }] },
  { id: 72,  name: "Colgate Maxfresh Toothpaste",      brand: "Colgate",      category: "Personal Care", variants: [{ weight: "150 g",  mrp: 85  }, { weight: "300 g", mrp: 160 }] },
  { id: 73,  name: "Pepsodent Germicheck Toothpaste",  brand: "Pepsodent",    category: "Personal Care", variants: [{ weight: "150 g",  mrp: 80  }, { weight: "300 g", mrp: 150 }] },

  // Household
  { id: 74,  name: "Surf Excel Easy Wash Detergent",   brand: "Surf Excel",   category: "Household",    variants: [{ weight: "500 g",  mrp: 75  }, { weight: "1 kg",  mrp: 145 }, { weight: "2 kg",  mrp: 280 }] },
  { id: 75,  name: "Ariel Matic Top Load Detergent",   brand: "Ariel",        category: "Household",    variants: [{ weight: "1 kg",   mrp: 220 }, { weight: "2 kg",  mrp: 420 }] },
  { id: 76,  name: "Vim Dishwash Liquid",              brand: "Vim",          category: "Household",    variants: [{ weight: "250 ml", mrp: 50  }, { weight: "500 ml", mrp: 95 }, { weight: "1 L",   mrp: 175 }] },
  { id: 77,  name: "Harpic Power Plus Toilet Cleaner", brand: "Harpic",       category: "Household",    variants: [{ weight: "500 ml", mrp: 90  }, { weight: "1 L",   mrp: 165 }] },
  { id: 78,  name: "Lizol All Surface Disinfectant",   brand: "Lizol",        category: "Household",    variants: [{ weight: "500 ml", mrp: 110 }, { weight: "1 L",   mrp: 200 }] },

  // Bakery
  { id: 79,  name: "Britannia 100% Whole Wheat Bread", brand: "Britannia",    category: "Bakery",       variants: [{ weight: "400 g",  mrp: 50  }, { weight: "800 g", mrp: 95  }] },
  { id: 80,  name: "Modern White Sandwich Bread",      brand: "Modern",       category: "Bakery",       variants: [{ weight: "400 g",  mrp: 45  }, { weight: "800 g", mrp: 85  }] },

  // Vegetables
  { id: 81,  name: "Fresh Tomatoes",                   brand: "Farm Fresh",   category: "Vegetables",   variants: [{ weight: "500 g",  mrp: 30  }, { weight: "1 kg",  mrp: 55  }] },
  { id: 82,  name: "Fresh Onions",                     brand: "Farm Fresh",   category: "Vegetables",   variants: [{ weight: "500 g",  mrp: 25  }, { weight: "1 kg",  mrp: 45  }, { weight: "3 kg",  mrp: 120 }] },
  { id: 83,  name: "Fresh Potatoes",                   brand: "Farm Fresh",   category: "Vegetables",   variants: [{ weight: "500 g",  mrp: 20  }, { weight: "1 kg",  mrp: 38  }, { weight: "5 kg",  mrp: 175 }] },
  { id: 84,  name: "Fresh Capsicum",                   brand: "Farm Fresh",   category: "Vegetables",   variants: [{ weight: "250 g",  mrp: 30  }, { weight: "500 g", mrp: 55  }] },
  { id: 85,  name: "Fresh Spinach",                    brand: "Farm Fresh",   category: "Vegetables",   variants: [{ weight: "250 g",  mrp: 25  }, { weight: "500 g", mrp: 45  }] },

  // Fruits
  { id: 86,  name: "Banana",                           brand: "Farm Fresh",   category: "Fruits",       variants: [{ weight: "1 dozen", mrp: 50 }, { weight: "500 g", mrp: 35  }] },
  { id: 87,  name: "Fresh Apples",                     brand: "Farm Fresh",   category: "Fruits",       variants: [{ weight: "500 g",  mrp: 80  }, { weight: "1 kg",  mrp: 155 }] },
  { id: 88,  name: "Mango Alphonso",                   brand: "Farm Fresh",   category: "Fruits",       variants: [{ weight: "500 g",  mrp: 120 }, { weight: "1 kg",  mrp: 230 }] },

  // Frozen
  { id: 89,  name: "McCain French Fries",              brand: "McCain",       category: "Frozen",       variants: [{ weight: "420 g",  mrp: 135 }, { weight: "1 kg",  mrp: 290 }] },
  { id: 90,  name: "Amul Masti Paneer",                brand: "Amul",         category: "Frozen",       variants: [{ weight: "200 g",  mrp: 95  }, { weight: "500 g", mrp: 230 }] },
  { id: 91,  name: "Kwality Wall's Cornetto Vanilla",  brand: "Kwality Wall's", category: "Frozen",     variants: [{ weight: "100 ml", mrp: 40  }, { weight: "4 pack", mrp: 145 }] },
  { id: 92,  name: "Vadilal Mango Ice Cream",          brand: "Vadilal",      category: "Frozen",       variants: [{ weight: "500 ml", mrp: 120 }, { weight: "1 L",   mrp: 220 }] },

  // Condiments
  { id: 93,  name: "Kissan Mixed Fruit Jam",           brand: "Kissan",       category: "Condiments",   variants: [{ weight: "200 g",  mrp: 75  }, { weight: "500 g", mrp: 165 }] },
  { id: 94,  name: "Maggi Hot & Sweet Sauce",          brand: "Maggi",        category: "Condiments",   variants: [{ weight: "200 g",  mrp: 55  }, { weight: "500 g", mrp: 125 }] },
  { id: 95,  name: "Heinz Tomato Ketchup",             brand: "Heinz",        category: "Condiments",   variants: [{ weight: "300 g",  mrp: 90  }, { weight: "500 g", mrp: 140 }] },
  { id: 96,  name: "Dr. Oetker Funfoods Mayonnaise",   brand: "Dr. Oetker",   category: "Condiments",   variants: [{ weight: "250 g",  mrp: 100 }, { weight: "875 g", mrp: 310 }] },

  // Staples
  { id: 97,  name: "Tata Salt",                        brand: "Tata",         category: "Staples",      variants: [{ weight: "1 kg",   mrp: 28  }, { weight: "2 kg",  mrp: 54  }] },
  { id: 98,  name: "Patanjali Desi Khand",             brand: "Patanjali",    category: "Staples",      variants: [{ weight: "1 kg",   mrp: 65  }, { weight: "5 kg",  mrp: 295 }] },
  { id: 99,  name: "Uttam Sugar",                      brand: "Uttam",        category: "Staples",      variants: [{ weight: "1 kg",   mrp: 45  }, { weight: "5 kg",  mrp: 210 }] },

  // Eggs
  { id: 100, name: "Farm Fresh Eggs",                  brand: "Country Delight", category: "Eggs",      variants: [{ weight: "6 pcs",  mrp: 55  }, { weight: "12 pcs", mrp: 105 }, { weight: "30 pcs", mrp: 255 }] },
  { id: 101, name: "Country Delight Organic Eggs",     brand: "Country Delight", category: "Eggs",      variants: [{ weight: "6 pcs",  mrp: 80  }, { weight: "12 pcs", mrp: 155 }] },

  // Baby
  { id: 102, name: "Pampers Premium Care Diapers",     brand: "Pampers",      category: "Baby",         variants: [{ weight: "20 pcs", mrp: 320 }, { weight: "56 pcs", mrp: 860 }] },
  { id: 103, name: "Nestlé Cerelac Wheat",             brand: "Nestlé",       category: "Baby",         variants: [{ weight: "300 g",  mrp: 190 }, { weight: "1 kg",  mrp: 600 }] },

  // Namkeen
  { id: 104, name: "Haldiram's Bhujia Sev",            brand: "Haldiram's",   category: "Namkeen",      variants: [{ weight: "200 g",  mrp: 70  }, { weight: "400 g", mrp: 130 }] },
  { id: 105, name: "Bikaji Bikaneri Bhujia",           brand: "Bikaji",       category: "Namkeen",      variants: [{ weight: "200 g",  mrp: 65  }, { weight: "500 g", mrp: 150 }] },
  { id: 106, name: "Haldiram's Khatta Meetha",         brand: "Haldiram's",   category: "Namkeen",      variants: [{ weight: "200 g",  mrp: 60  }, { weight: "400 g", mrp: 115 }] },
  { id: 107, name: "Bikaji Chana Dal",                 brand: "Bikaji",       category: "Namkeen",      variants: [{ weight: "200 g",  mrp: 60  }, { weight: "500 g", mrp: 140 }] },

  // Tea
  { id: 108, name: "Tata Tea Gold",                    brand: "Tata Tea",     category: "Tea",          variants: [{ weight: "250 g",  mrp: 145 }, { weight: "500 g", mrp: 280 }, { weight: "1 kg",  mrp: 540 }] },
  { id: 109, name: "Red Label Natural Care Tea",       brand: "Brooke Bond",  category: "Tea",          variants: [{ weight: "250 g",  mrp: 125 }, { weight: "500 g", mrp: 240 }] },
  { id: 110, name: "Taj Mahal Tea",                    brand: "Brooke Bond",  category: "Tea",          variants: [{ weight: "250 g",  mrp: 155 }, { weight: "500 g", mrp: 295 }] },
  { id: 111, name: "Wagh Bakri Premium Tea",           brand: "Wagh Bakri",   category: "Tea",          variants: [{ weight: "250 g",  mrp: 140 }, { weight: "500 g", mrp: 265 }] },

  // Health
  { id: 112, name: "Yoga Bar Oats & Chocolate Protein Bar", brand: "Yoga Bar", category: "Health",      variants: [{ weight: "38 g",   mrp: 60  }, { weight: "6 pack", mrp: 330 }] },
  { id: 113, name: "Horlicks Health Drink",            brand: "Horlicks",     category: "Health",       variants: [{ weight: "500 g",  mrp: 265 }, { weight: "1 kg",  mrp: 495 }] },
  { id: 114, name: "Boost Energy Drink",               brand: "Boost",        category: "Health",       variants: [{ weight: "500 g",  mrp: 225 }, { weight: "1 kg",  mrp: 430 }] },
];
