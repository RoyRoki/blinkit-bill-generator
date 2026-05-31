export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  variants: { weight: string; mrp: number }[];
  image: string;
}

// Using Unsplash images for high-quality product photos
const UNSPLASH = (id: string, w = 120, h = 120) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

export const PRODUCTS: Product[] = [
  // Dairy
  { id: 1, name: "Amul Taaza Toned Milk", brand: "Amul", category: "Dairy", variants: [{ weight: "500 ml", mrp: 28 }, { weight: "1 L", mrp: 54 }, { weight: "2 L", mrp: 106 }], image: "https://images.openfoodfacts.org/images/products/890/480/000/1234/front_en.3.400.jpg" },
  { id: 2, name: "Amul Pasteurised Butter", brand: "Amul", category: "Dairy", variants: [{ weight: "100 g", mrp: 55 }, { weight: "500 g", mrp: 275 }], image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=120&h=120&fit=crop" },
  { id: 3, name: "Amul Gold Full Cream Milk", brand: "Amul", category: "Dairy", variants: [{ weight: "500 ml", mrp: 32 }, { weight: "1 L", mrp: 62 }], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=120&h=120&fit=crop" },
  { id: 4, name: "Mother Dairy Toned Milk", brand: "Mother Dairy", category: "Dairy", variants: [{ weight: "500 ml", mrp: 26 }, { weight: "1 L", mrp: 50 }], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=120&h=120&fit=crop" },
  { id: 5, name: "Amul Mozzarella Cheese", brand: "Amul", category: "Dairy", variants: [{ weight: "200 g", mrp: 120 }, { weight: "400 g", mrp: 230 }], image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=120&h=120&fit=crop" },
  { id: 6, name: "Britannia Cheese Slices", brand: "Britannia", category: "Dairy", variants: [{ weight: "100 g", mrp: 80 }, { weight: "200 g", mrp: 155 }], image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=120&h=120&fit=crop" },
  { id: 7, name: "Amul Curd", brand: "Amul", category: "Dairy", variants: [{ weight: "200 g", mrp: 25 }, { weight: "400 g", mrp: 48 }, { weight: "1 kg", mrp: 108 }], image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&h=120&fit=crop" },
  { id: 8, name: "Nestlé Everyday Dairy Whitener", brand: "Nestlé", category: "Dairy", variants: [{ weight: "200 g", mrp: 110 }, { weight: "400 g", mrp: 215 }], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=120&h=120&fit=crop" },

  // Cereals & Breakfast
  { id: 9, name: "Nestlé Koko Krunch Breakfast Cereal", brand: "Nestlé", category: "Cereals", variants: [{ weight: "375 g", mrp: 199 }, { weight: "700 g", mrp: 350 }], image: "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=120&h=120&fit=crop" },
  { id: 10, name: "Kellogg's Corn Flakes", brand: "Kellogg's", category: "Cereals", variants: [{ weight: "250 g", mrp: 115 }, { weight: "475 g", mrp: 210 }, { weight: "875 g", mrp: 380 }], image: "https://images.unsplash.com/photo-1557308536-ee471ef2c390?w=120&h=120&fit=crop" },
  { id: 11, name: "Quaker Oats", brand: "Quaker", category: "Cereals", variants: [{ weight: "500 g", mrp: 110 }, { weight: "1 kg", mrp: 205 }, { weight: "2 kg", mrp: 390 }], image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=120&h=120&fit=crop" },
  { id: 12, name: "Saffola Oats", brand: "Saffola", category: "Cereals", variants: [{ weight: "400 g", mrp: 99 }, { weight: "1 kg", mrp: 220 }], image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=120&h=120&fit=crop" },
  { id: 13, name: "Muesli Fruit & Nut", brand: "Kellogg's", category: "Cereals", variants: [{ weight: "500 g", mrp: 280 }, { weight: "1 kg", mrp: 530 }], image: "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=120&h=120&fit=crop" },

  // Snacks & Chips
  { id: 14, name: "Lay's India's Magic Masala Potato Chips", brand: "Lay's", category: "Snacks", variants: [{ weight: "26 g", mrp: 10 }, { weight: "40 g", mrp: 20 }, { weight: "73 g", mrp: 35 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 15, name: "Lay's American Style Cream & Onion Chips", brand: "Lay's", category: "Snacks", variants: [{ weight: "26 g", mrp: 10 }, { weight: "52 g", mrp: 20 }, { weight: "73 g", mrp: 35 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 16, name: "Kurkure Masala Munch", brand: "Kurkure", category: "Snacks", variants: [{ weight: "45 g", mrp: 20 }, { weight: "90 g", mrp: 38 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 17, name: "Pringles Original", brand: "Pringles", category: "Snacks", variants: [{ weight: "107 g", mrp: 175 }, { weight: "165 g", mrp: 260 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 18, name: "Haldiram's Aloo Bhujia", brand: "Haldiram's", category: "Snacks", variants: [{ weight: "150 g", mrp: 60 }, { weight: "400 g", mrp: 145 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 19, name: "Haldiram's Moong Dal", brand: "Haldiram's", category: "Snacks", variants: [{ weight: "200 g", mrp: 70 }, { weight: "400 g", mrp: 130 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 20, name: "Britannia NutriChoice Digestive", brand: "Britannia", category: "Snacks", variants: [{ weight: "100 g", mrp: 35 }, { weight: "400 g", mrp: 130 }], image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop" },

  // Biscuits & Cookies
  { id: 21, name: "Parle-G Original Gluco Biscuits", brand: "Parle", category: "Biscuits", variants: [{ weight: "200 g", mrp: 20 }, { weight: "800 g", mrp: 50 }, { weight: "1 kg", mrp: 65 }], image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop" },
  { id: 22, name: "Oreo Chocolate Sandwich Cookies", brand: "Oreo", category: "Biscuits", variants: [{ weight: "120 g", mrp: 50 }, { weight: "300 g", mrp: 115 }], image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop" },
  { id: 23, name: "Good Day Cashew Biscuits", brand: "Britannia", category: "Biscuits", variants: [{ weight: "100 g", mrp: 35 }, { weight: "200 g", mrp: 65 }], image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop" },
  { id: 24, name: "Hide & Seek Chocolate Chip Cookies", brand: "Parle", category: "Biscuits", variants: [{ weight: "100 g", mrp: 30 }, { weight: "300 g", mrp: 85 }], image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=120&h=120&fit=crop" },
  { id: 25, name: "Sunfeast Dark Fantasy Choco Fills", brand: "Sunfeast", category: "Biscuits", variants: [{ weight: "75 g", mrp: 30 }, { weight: "300 g", mrp: 110 }], image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=120&h=120&fit=crop" },

  // Chocolates
  { id: 26, name: "Cadbury Dairy Milk Chocolate", brand: "Cadbury", category: "Chocolates", variants: [{ weight: "40 g", mrp: 50 }, { weight: "120 g", mrp: 120 }, { weight: "200 g", mrp: 195 }], image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=120&h=120&fit=crop" },
  { id: 27, name: "KitKat 4 Finger Chocolate Bar", brand: "Nestlé", category: "Chocolates", variants: [{ weight: "41.5 g", mrp: 50 }, { weight: "120 g", mrp: 150 }], image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=120&h=120&fit=crop" },
  { id: 28, name: "5 Star Chocolate Bar", brand: "Cadbury", category: "Chocolates", variants: [{ weight: "40 g", mrp: 20 }, { weight: "94 g", mrp: 50 }], image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=120&h=120&fit=crop" },
  { id: 29, name: "Snickers Chocolate Bar", brand: "Mars", category: "Chocolates", variants: [{ weight: "50 g", mrp: 50 }, { weight: "100 g", mrp: 95 }], image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=120&h=120&fit=crop" },
  { id: 30, name: "Cadbury Bournville Dark Chocolate", brand: "Cadbury", category: "Chocolates", variants: [{ weight: "80 g", mrp: 80 }, { weight: "160 g", mrp: 155 }], image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=120&h=120&fit=crop" },

  // Beverages
  { id: 31, name: "Tropicana 100% Orange Juice", brand: "Tropicana", category: "Beverages", variants: [{ weight: "1 L", mrp: 150 }, { weight: "1.8 L", mrp: 260 }], image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=120&h=120&fit=crop" },
  { id: 32, name: "Real Fruit Power Mango Juice", brand: "Real", category: "Beverages", variants: [{ weight: "1 L", mrp: 120 }, { weight: "1.2 L", mrp: 140 }], image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=120&h=120&fit=crop" },
  { id: 33, name: "Coca-Cola", brand: "Coca-Cola", category: "Beverages", variants: [{ weight: "300 ml", mrp: 40 }, { weight: "600 ml", mrp: 45 }, { weight: "2 L", mrp: 95 }], image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=120&h=120&fit=crop" },
  { id: 34, name: "Pepsi", brand: "PepsiCo", category: "Beverages", variants: [{ weight: "250 ml", mrp: 20 }, { weight: "600 ml", mrp: 45 }, { weight: "2 L", mrp: 90 }], image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=120&h=120&fit=crop" },
  { id: 35, name: "7UP Lemon Lime Flavoured Drink", brand: "7UP", category: "Beverages", variants: [{ weight: "250 ml", mrp: 20 }, { weight: "600 ml", mrp: 40 }], image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=120&h=120&fit=crop" },
  { id: 36, name: "Bisleri Mineral Water", brand: "Bisleri", category: "Beverages", variants: [{ weight: "500 ml", mrp: 20 }, { weight: "1 L", mrp: 20 }, { weight: "2 L", mrp: 45 }], image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=120&h=120&fit=crop" },
  { id: 37, name: "Red Bull Energy Drink", brand: "Red Bull", category: "Beverages", variants: [{ weight: "250 ml", mrp: 110 }, { weight: "355 ml", mrp: 165 }], image: "https://images.unsplash.com/photo-1570498839593-e565b39455fc?w=120&h=120&fit=crop" },
  { id: 38, name: "Nescafé Classic Coffee", brand: "Nescafé", category: "Beverages", variants: [{ weight: "50 g", mrp: 110 }, { weight: "100 g", mrp: 210 }], image: "https://images.unsplash.com/photo-1497935586047-9395ee065f0a?w=120&h=120&fit=crop" },
  { id: 39, name: "Bru Gold Coffee", brand: "Bru", category: "Beverages", variants: [{ weight: "50 g", mrp: 125 }, { weight: "100 g", mrp: 235 }], image: "https://images.unsplash.com/photo-1497935586047-9395ee065f0a?w=120&h=120&fit=crop" },
  { id: 40, name: "Lipton Green Tea", brand: "Lipton", category: "Beverages", variants: [{ weight: "25 bags", mrp: 85 }, { weight: "50 bags", mrp: 160 }], image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },

  // Instant Noodles & Pasta
  { id: 41, name: "Maggi Pazzta Cheese Macaroni", brand: "Maggi", category: "Noodles", variants: [{ weight: "64 g", mrp: 25 }, { weight: "150 g", mrp: 55 }], image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=120&h=120&fit=crop" },
  { id: 42, name: "Maggi 2-Minute Masala Noodles", brand: "Maggi", category: "Noodles", variants: [{ weight: "70 g", mrp: 14 }, { weight: "280 g", mrp: 55 }, { weight: "560 g", mrp: 105 }], image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=120&h=120&fit=crop" },
  { id: 43, name: "Yippee Noodles Magic Masala", brand: "Sunfeast", category: "Noodles", variants: [{ weight: "70 g", mrp: 15 }, { weight: "280 g", mrp: 57 }], image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=120&h=120&fit=crop" },

  // Oil & Ghee
  { id: 44, name: "Fortune Kachi Ghani Pure Mustard Oil", brand: "Fortune", category: "Oil", variants: [{ weight: "1 L", mrp: 140 }, { weight: "2 L", mrp: 275 }, { weight: "5 L", mrp: 650 }], image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=120&h=120&fit=crop" },
  { id: 45, name: "Saffola Total Oil", brand: "Saffola", category: "Oil", variants: [{ weight: "1 L", mrp: 199 }, { weight: "2 L", mrp: 390 }], image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=120&h=120&fit=crop" },
  { id: 46, name: "Amul Pure Ghee", brand: "Amul", category: "Oil", variants: [{ weight: "500 ml", mrp: 280 }, { weight: "1 L", mrp: 550 }], image: "https://images.unsplash.com/photo-1631201807730-17d8e2c2f6ab?w=120&h=120&fit=crop" },
  { id: 47, name: "Fortune Sunflower Oil", brand: "Fortune", category: "Oil", variants: [{ weight: "1 L", mrp: 130 }, { weight: "2 L", mrp: 255 }, { weight: "5 L", mrp: 600 }], image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=120&h=120&fit=crop" },

  // Spices & Masala
  { id: 48, name: "MDH Garam Masala", brand: "MDH", category: "Spices", variants: [{ weight: "100 g", mrp: 65 }, { weight: "500 g", mrp: 295 }], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=120&h=120&fit=crop" },
  { id: 49, name: "Everest Chilli Powder", brand: "Everest", category: "Spices", variants: [{ weight: "100 g", mrp: 48 }, { weight: "500 g", mrp: 215 }], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=120&h=120&fit=crop" },
  { id: 50, name: "MDH Chole Masala", brand: "MDH", category: "Spices", variants: [{ weight: "100 g", mrp: 55 }, { weight: "500 g", mrp: 250 }], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=120&h=120&fit=crop" },
  { id: 51, name: "Badshah Pav Bhaji Masala", brand: "Badshah", category: "Spices", variants: [{ weight: "100 g", mrp: 50 }, { weight: "500 g", mrp: 220 }], image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=120&h=120&fit=crop" },
  { id: 52, name: "Catch Turmeric Powder", brand: "Catch", category: "Spices", variants: [{ weight: "100 g", mrp: 35 }, { weight: "500 g", mrp: 155 }], image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=120&h=120&fit=crop" },

  // Rice & Atta
  { id: 53, name: "India Gate Basmati Rice", brand: "India Gate", category: "Rice", variants: [{ weight: "1 kg", mrp: 120 }, { weight: "5 kg", mrp: 575 }, { weight: "10 kg", mrp: 1100 }], image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&h=120&fit=crop" },
  { id: 54, name: "Aashirvaad Atta", brand: "Aashirvaad", category: "Atta", variants: [{ weight: "1 kg", mrp: 60 }, { weight: "5 kg", mrp: 280 }, { weight: "10 kg", mrp: 545 }], image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=120&h=120&fit=crop" },
  { id: 55, name: "Fortune Chakki Fresh Atta", brand: "Fortune", category: "Atta", variants: [{ weight: "5 kg", mrp: 265 }, { weight: "10 kg", mrp: 520 }], image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=120&h=120&fit=crop" },
  { id: 56, name: "Daawat Extra Long Basmati Rice", brand: "Daawat", category: "Rice", variants: [{ weight: "1 kg", mrp: 130 }, { weight: "5 kg", mrp: 620 }], image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&h=120&fit=crop" },

  // Dal & Pulses
  { id: 57, name: "Tata Sampann Chana Dal", brand: "Tata Sampann", category: "Dal", variants: [{ weight: "500 g", mrp: 85 }, { weight: "1 kg", mrp: 165 }], image: "https://images.unsplash.com/photo-1585996688582-de6ff40f4069?w=120&h=120&fit=crop" },
  { id: 58, name: "Tata Sampann Toor Dal", brand: "Tata Sampann", category: "Dal", variants: [{ weight: "500 g", mrp: 95 }, { weight: "1 kg", mrp: 185 }], image: "https://images.unsplash.com/photo-1585996688582-de6ff40f4069?w=120&h=120&fit=crop" },
  { id: 59, name: "Tata Sampann Moong Dal", brand: "Tata Sampann", category: "Dal", variants: [{ weight: "500 g", mrp: 90 }, { weight: "1 kg", mrp: 175 }], image: "https://images.unsplash.com/photo-1585996688582-de6ff40f4069?w=120&h=120&fit=crop" },

  // Personal Care
  { id: 60, name: "Dove Moisturising Body Wash", brand: "Dove", category: "Personal Care", variants: [{ weight: "190 ml", mrp: 195 }, { weight: "550 ml", mrp: 440 }], image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=120&h=120&fit=crop" },
  { id: 61, name: "Head & Shoulders Anti-Dandruff Shampoo", brand: "H&S", category: "Personal Care", variants: [{ weight: "180 ml", mrp: 165 }, { weight: "340 ml", mrp: 295 }], image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=120&h=120&fit=crop" },
  { id: 62, name: "Pantene Silky Smooth Shampoo", brand: "Pantene", category: "Personal Care", variants: [{ weight: "180 ml", mrp: 175 }, { weight: "340 ml", mrp: 305 }], image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=120&h=120&fit=crop" },
  { id: 63, name: "Lifebuoy Total 10 Handwash", brand: "Lifebuoy", category: "Personal Care", variants: [{ weight: "190 ml", mrp: 70 }, { weight: "400 ml", mrp: 120 }], image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=120&h=120&fit=crop" },
  { id: 64, name: "Colgate Maxfresh Toothpaste", brand: "Colgate", category: "Personal Care", variants: [{ weight: "150 g", mrp: 85 }, { weight: "300 g", mrp: 160 }], image: "https://images.unsplash.com/photo-1559591937-abc77b759a4a?w=120&h=120&fit=crop" },
  { id: 65, name: "Pepsodent Germicheck Toothpaste", brand: "Pepsodent", category: "Personal Care", variants: [{ weight: "150 g", mrp: 80 }, { weight: "300 g", mrp: 150 }], image: "https://images.unsplash.com/photo-1559591937-abc77b759a4a?w=120&h=120&fit=crop" },

  // Household
  { id: 66, name: "Surf Excel Easy Wash Detergent", brand: "Surf Excel", category: "Household", variants: [{ weight: "500 g", mrp: 75 }, { weight: "1 kg", mrp: 145 }, { weight: "2 kg", mrp: 280 }], image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=120&h=120&fit=crop" },
  { id: 67, name: "Ariel Matic Top Load Detergent", brand: "Ariel", category: "Household", variants: [{ weight: "1 kg", mrp: 220 }, { weight: "2 kg", mrp: 420 }], image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=120&h=120&fit=crop" },
  { id: 68, name: "Vim Dishwash Liquid", brand: "Vim", category: "Household", variants: [{ weight: "250 ml", mrp: 50 }, { weight: "500 ml", mrp: 95 }, { weight: "1 L", mrp: 175 }], image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=120&h=120&fit=crop" },
  { id: 69, name: "Harpic Power Plus Toilet Cleaner", brand: "Harpic", category: "Household", variants: [{ weight: "500 ml", mrp: 90 }, { weight: "1 L", mrp: 165 }], image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=120&h=120&fit=crop" },
  { id: 70, name: "Lizol All Surface Disinfectant", brand: "Lizol", category: "Household", variants: [{ weight: "500 ml", mrp: 110 }, { weight: "1 L", mrp: 200 }], image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=120&h=120&fit=crop" },

  // Bread & Bakery
  { id: 71, name: "Britannia 100% Whole Wheat Bread", brand: "Britannia", category: "Bakery", variants: [{ weight: "400 g", mrp: 50 }, { weight: "800 g", mrp: 95 }], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop" },
  { id: 72, name: "Modern White Sandwich Bread", brand: "Modern", category: "Bakery", variants: [{ weight: "400 g", mrp: 45 }, { weight: "800 g", mrp: 85 }], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop" },
  { id: 73, name: "Britannia Bourbon Biscuits", brand: "Britannia", category: "Bakery", variants: [{ weight: "100 g", mrp: 25 }, { weight: "600 g", mrp: 135 }], image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=120&h=120&fit=crop" },

  // Fruits & Vegetables (fresh)
  { id: 74, name: "Fresh Tomatoes", brand: "Farm Fresh", category: "Vegetables", variants: [{ weight: "500 g", mrp: 30 }, { weight: "1 kg", mrp: 55 }], image: "https://images.unsplash.com/photo-1546470427-e26264be0b11?w=120&h=120&fit=crop" },
  { id: 75, name: "Fresh Onions", brand: "Farm Fresh", category: "Vegetables", variants: [{ weight: "500 g", mrp: 25 }, { weight: "1 kg", mrp: 45 }, { weight: "3 kg", mrp: 120 }], image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=120&h=120&fit=crop" },
  { id: 76, name: "Fresh Potatoes", brand: "Farm Fresh", category: "Vegetables", variants: [{ weight: "500 g", mrp: 20 }, { weight: "1 kg", mrp: 38 }, { weight: "5 kg", mrp: 175 }], image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=120&h=120&fit=crop" },
  { id: 77, name: "Banana", brand: "Farm Fresh", category: "Fruits", variants: [{ weight: "1 dozen", mrp: 50 }, { weight: "500 g", mrp: 35 }], image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=120&h=120&fit=crop" },
  { id: 78, name: "Fresh Apples", brand: "Farm Fresh", category: "Fruits", variants: [{ weight: "500 g", mrp: 80 }, { weight: "1 kg", mrp: 155 }], image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=120&h=120&fit=crop" },
  { id: 79, name: "Mango Alphonso", brand: "Farm Fresh", category: "Fruits", variants: [{ weight: "500 g", mrp: 120 }, { weight: "1 kg", mrp: 230 }], image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=120&h=120&fit=crop" },

  // Frozen Foods
  { id: 80, name: "McCain French Fries", brand: "McCain", category: "Frozen", variants: [{ weight: "420 g", mrp: 135 }, { weight: "1 kg", mrp: 290 }], image: "https://images.unsplash.com/photo-1639744091981-2f3a4f0e3b2a?w=120&h=120&fit=crop" },
  { id: 81, name: "Amul Masti Paneer", brand: "Amul", category: "Frozen", variants: [{ weight: "200 g", mrp: 95 }, { weight: "500 g", mrp: 230 }], image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=120&h=120&fit=crop" },
  { id: 82, name: "Kwality Wall's Cornetto Vanilla", brand: "Kwality Wall's", category: "Frozen", variants: [{ weight: "100 ml", mrp: 40 }, { weight: "4 pack", mrp: 145 }], image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=120&h=120&fit=crop" },
  { id: 83, name: "Vadilal Mango Ice Cream", brand: "Vadilal", category: "Frozen", variants: [{ weight: "500 ml", mrp: 120 }, { weight: "1 L", mrp: 220 }], image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=120&h=120&fit=crop" },

  // Condiments & Sauces
  { id: 84, name: "Kissan Mixed Fruit Jam", brand: "Kissan", category: "Condiments", variants: [{ weight: "200 g", mrp: 75 }, { weight: "500 g", mrp: 165 }], image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&h=120&fit=crop" },
  { id: 85, name: "Maggi Hot & Sweet Sauce", brand: "Maggi", category: "Condiments", variants: [{ weight: "200 g", mrp: 55 }, { weight: "500 g", mrp: 125 }], image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=120&h=120&fit=crop" },
  { id: 86, name: "Heinz Tomato Ketchup", brand: "Heinz", category: "Condiments", variants: [{ weight: "300 g", mrp: 90 }, { weight: "500 g", mrp: 140 }], image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=120&h=120&fit=crop" },
  { id: 87, name: "Dr. Oetker Funfoods Mayonnaise", brand: "Dr. Oetker", category: "Condiments", variants: [{ weight: "250 g", mrp: 100 }, { weight: "875 g", mrp: 310 }], image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=120&h=120&fit=crop" },

  // Sugar & Salt
  { id: 88, name: "Tata Salt", brand: "Tata", category: "Staples", variants: [{ weight: "1 kg", mrp: 28 }, { weight: "2 kg", mrp: 54 }], image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=120&h=120&fit=crop" },
  { id: 89, name: "Patanjali Desi Khand", brand: "Patanjali", category: "Staples", variants: [{ weight: "1 kg", mrp: 65 }, { weight: "5 kg", mrp: 295 }], image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=120&h=120&fit=crop" },
  { id: 90, name: "Uttam Sugar", brand: "Uttam", category: "Staples", variants: [{ weight: "1 kg", mrp: 45 }, { weight: "5 kg", mrp: 210 }], image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=120&h=120&fit=crop" },

  // Eggs & Meat
  { id: 91, name: "Farm Fresh Eggs", brand: "Country Delight", category: "Eggs", variants: [{ weight: "6 pcs", mrp: 55 }, { weight: "12 pcs", mrp: 105 }, { weight: "30 pcs", mrp: 255 }], image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=120&h=120&fit=crop" },
  { id: 92, name: "Country Delight Organic Eggs", brand: "Country Delight", category: "Eggs", variants: [{ weight: "6 pcs", mrp: 80 }, { weight: "12 pcs", mrp: 155 }], image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=120&h=120&fit=crop" },

  // Baby Products
  { id: 93, name: "Pampers Premium Care Diapers", brand: "Pampers", category: "Baby", variants: [{ weight: "20 pcs", mrp: 320 }, { weight: "56 pcs", mrp: 860 }], image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=120&h=120&fit=crop" },
  { id: 94, name: "Nestlé Cerelac Wheat", brand: "Nestlé", category: "Baby", variants: [{ weight: "300 g", mrp: 190 }, { weight: "1 kg", mrp: 600 }], image: "https://images.unsplash.com/photo-1557308536-ee471ef2c390?w=120&h=120&fit=crop" },

  // Namkeen & Indian Snacks
  { id: 95, name: "Haldiram's Bhujia Sev", brand: "Haldiram's", category: "Namkeen", variants: [{ weight: "200 g", mrp: 70 }, { weight: "400 g", mrp: 130 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 96, name: "Bikaji Bikaneri Bhujia", brand: "Bikaji", category: "Namkeen", variants: [{ weight: "200 g", mrp: 65 }, { weight: "500 g", mrp: 150 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 97, name: "Haldiram's Khatta Meetha", brand: "Haldiram's", category: "Namkeen", variants: [{ weight: "200 g", mrp: 60 }, { weight: "400 g", mrp: 115 }], image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=120&h=120&fit=crop" },
  { id: 98, name: "Bikaji Chana Dal", brand: "Bikaji", category: "Namkeen", variants: [{ weight: "200 g", mrp: 60 }, { weight: "500 g", mrp: 140 }], image: "https://images.unsplash.com/photo-1585996688582-de6ff40f4069?w=120&h=120&fit=crop" },

  // Tea
  { id: 99, name: "Tata Tea Gold", brand: "Tata Tea", category: "Tea", variants: [{ weight: "250 g", mrp: 145 }, { weight: "500 g", mrp: 280 }, { weight: "1 kg", mrp: 540 }], image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },
  { id: 100, name: "Red Label Natural Care Tea", brand: "Brooke Bond", category: "Tea", variants: [{ weight: "250 g", mrp: 125 }, { weight: "500 g", mrp: 240 }], image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },
  { id: 101, name: "Taj Mahal Tea", brand: "Brooke Bond", category: "Tea", variants: [{ weight: "250 g", mrp: 155 }, { weight: "500 g", mrp: 295 }], image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },
  { id: 102, name: "Wagh Bakri Premium Tea", brand: "Wagh Bakri", category: "Tea", variants: [{ weight: "250 g", mrp: 140 }, { weight: "500 g", mrp: 265 }], image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=120&h=120&fit=crop" },

  // Energy Bars & Health
  { id: 103, name: "Yoga Bar Oats & Chocolate Protein Bar", brand: "Yoga Bar", category: "Health", variants: [{ weight: "38 g", mrp: 60 }, { weight: "6 pack", mrp: 330 }], image: "https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=120&h=120&fit=crop" },
  { id: 104, name: "Horlicks Health Drink", brand: "Horlicks", category: "Health", variants: [{ weight: "500 g", mrp: 265 }, { weight: "1 kg", mrp: 495 }], image: "https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=120&h=120&fit=crop" },
  { id: 105, name: "Boost Energy Drink", brand: "Boost", category: "Health", variants: [{ weight: "500 g", mrp: 225 }, { weight: "1 kg", mrp: 430 }], image: "https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=120&h=120&fit=crop" },

  // More Snacks
  { id: 106, name: "Doritos Nacho Cheese Flavoured Chips", brand: "Doritos", category: "Snacks", variants: [{ weight: "36 g", mrp: 30 }, { weight: "133 g", mrp: 95 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 107, name: "Bingo Mad Angles Achaari Masti", brand: "Bingo", category: "Snacks", variants: [{ weight: "38 g", mrp: 20 }, { weight: "160 g", mrp: 75 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 108, name: "Too Yumm Multigrain Chips", brand: "Too Yumm", category: "Snacks", variants: [{ weight: "55 g", mrp: 30 }, { weight: "140 g", mrp: 70 }], image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&h=120&fit=crop" },
  { id: 109, name: "Popcorn Chicago Style", brand: "Act II", category: "Snacks", variants: [{ weight: "45 g", mrp: 20 }, { weight: "130 g", mrp: 50 }], image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=120&h=120&fit=crop" },

  // More Dairy
  { id: 110, name: "Yakult Probiotic Drink", brand: "Yakult", category: "Dairy", variants: [{ weight: "5 bottles", mrp: 85 }, { weight: "10 bottles", mrp: 165 }], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=120&h=120&fit=crop" },
  { id: 111, name: "Epigamia Greek Yogurt Blueberry", brand: "Epigamia", category: "Dairy", variants: [{ weight: "90 g", mrp: 60 }, { weight: "4 pack", mrp: 225 }], image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&h=120&fit=crop" },
  { id: 112, name: "Amul Shrikhand Mango", brand: "Amul", category: "Dairy", variants: [{ weight: "100 g", mrp: 50 }, { weight: "500 g", mrp: 215 }], image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&h=120&fit=crop" },
];
