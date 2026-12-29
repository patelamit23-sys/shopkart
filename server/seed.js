
const mongoose = require("mongoose")
require("dotenv").config()
const dns = require("dns")
dns.setServers(["8.8.8.8", "8.8.4.4"])
const Product = require("./models/Product")


const products = [
 {
    
    name: "iPhone 15",
    brand: "Apple",
    category: "Smartphones",
    price: 65999,
    mrp: 79900,
    rating: 4.7,
    stock: 18,
    image: "/images/iphone-15.jpg",
    badge: "Bestseller",
    description: "6.1-inch Super Retina XDR display, A16 Bionic chip, 48MP main camera, USB-C, all-day battery life."
  },
  {
    
    name: "iPhone 14",
    brand: "Apple",
    category: "Smartphones",
    price: 54999,
    mrp: 69900,
    rating: 4.6,
    stock: 22,
    image: "/images/iphone-14.jpg",
    description: "A15 Bionic chip, advanced dual-camera system, Crash Detection, and up to 20 hours of video playback."
  },
  {
   
    name: "Galaxy S24",
    brand: "Samsung",
    category: "Smartphones",
    price: 74999,
    mrp: 84999,
    rating: 4.5,
    stock: 15,
    image: "/images/galaxy-s24.png",
    badge: "New",
    description: "6.2-inch Dynamic AMOLED 2X display, Snapdragon 8 Gen 3, Galaxy AI features, 50MP triple camera."
  },
  {
   
    name: "Galaxy A54",
    brand: "Samsung",
    category: "Smartphones",
    price: 29999,
    mrp: 38999,
    rating: 4.3,
    stock: 30,
    image: "/images/galaxy-a54.jpg",
    description: "Super AMOLED display, 50MP OIS camera, 5000mAh battery, IP67 water resistance."
  },
  {
    
    name: "OnePlus 12",
    brand: "OnePlus",
    category: "Smartphones",
    price: 64999,
    mrp: 69999,
    rating: 4.6,
    stock: 20,
    image: "/images/oneplus-12.png",
    description: "Snapdragon 8 Gen 3, Hasselblad camera system, 100W SUPERVOOC fast charging, 120Hz LTPO display."
  },
  {
    
    name: "Redmi Note 13 Pro",
    brand: "Xiaomi",
    category: "Smartphones",
    price: 24999,
    mrp: 29999,
    rating: 4.2,
    stock: 35,
    image: "/images/redmi-note-13-pro.jpg",
    badge: "Best Value",
    description: "200MP OIS camera, AMOLED display with 120Hz refresh rate, 67W turbo charging."
  },
  {
    
    name: "Pixel 8",
    brand: "Google",
    category: "Smartphones",
    price: 59999,
    mrp: 75999,
    rating: 4.5,
    stock: 12,
    image: "/images/pixel-8.jpg",
    description: "Google Tensor G3 chip, Magic Editor, Best Take, 7 years of OS and security updates."
  },
  {
    
    name: "Moto Edge 50",
    brand: "Motorola",
    category: "Smartphones",
    price: 27999,
    mrp: 33999,
    rating: 4.1,
    stock: 25,
    image: "/images/moto-edge-50.jpg",
    description: "Curved pOLED display, 50MP OIS camera, 68W TurboPower charging, IP68 rated."
  },
  {
    
    name: "Nothing Phone 2",
    brand: "Nothing",
    category: "Smartphones",
    price: 39999,
    mrp: 44999,
    rating: 4.4,
    stock: 16,
    image: "/images/nothing-phone-2.jpg",
    badge: "Trending",
    description: "Unique Glyph Interface, Snapdragon 8+ Gen 1, 120Hz LTPO OLED display, clean near-stock Android."
  },
  {
    
    name: "Vivo V29",
    brand: "Vivo",
    category: "Smartphones",
    price: 32999,
    mrp: 36999,
    rating: 4.2,
    stock: 28,
    image: "/images/vivo-v29.jpg",
    description: "Curved AMOLED display, 50MP Aura Light portrait camera, 80W FlashCharge."
  },
  {
    
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 1499,
    mrp: 2999,
    rating: 4.2,
    stock: 25,
    "image": "/images/headphone.jpg",
    description: "Over-ear wireless headphones with 30-hour battery life, active noise cancellation, and deep bass."
  },
  {
    
    name: "Smartwatch Pro Series",
    category: "Electronics",
    price: 3999,
    mrp: 5999,
    rating: 4.4,
    stock: 12,
    image: "/images/smartwatch.jpg",
    badge: "Bestseller",
    description: "AMOLED display smartwatch with heart-rate monitoring, SpO2, and 7-day battery backup."
  },
  {
    
    name: "Mechanical Gaming Keyboard",
    category: "Electronics",
    price: 2799,
    mrp: 3999,
    rating: 4.5,
    stock: 20,
    image: "/images/keyboard.jpg",
    description: "RGB backlit mechanical keyboard with blue switches, ideal for gaming and typing."
  },
  {
    
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 1199,
    mrp: 1999,
    rating: 4.2,
    stock: 28,
    image: "/images/speaker.jpg",
    description: "Compact waterproof speaker with 12-hour playtime and deep bass."
  },
  {
    
    name: "Laptop 15.6\" Core i5",
    category: "Electronics",
    price: 48999,
    mrp: 59999,
    rating: 4.5,
    stock: 10,
    image: "/images/laptop.jpg",
    badge: "New",
    description: "Intel Core i5, 16GB RAM, 512GB SSD, 15.6-inch FHD display, ideal for work and study."
  },
  {
    
    name: "Android Tablet 10\"",
    category: "Electronics",
    price: 14999,
    mrp: 18999,
    rating: 4.1,
    stock: 18,
    image: "/images/tablet.jpg",
    description: "10.1-inch display, octa-core processor, 6GB RAM, all-day battery, great for streaming and reading."
  },
  {
    
    name: "DSLR Camera",
    category: "Electronics",
    price: 42999,
    mrp: 52999,
    rating: 4.6,
    stock: 8,
    image: "/images/dslr.jpg",
    description: "24.1MP APS-C sensor, 4K video recording, dual kit lens included, perfect for hobbyist photographers."
  },
  {
    
    name: "True Wireless Earbuds",
    category: "Electronics",
    price: 1999,
    mrp: 3499,
    rating: 4.3,
    stock: 32,
    image: "/images/earbuds.jpg",
    badge: "Trending",
    description: "Active noise cancellation, 30-hour total battery with case, IPX5 sweat resistance."
  },
  {
    
    name: "20000mAh Power Bank",
    category: "Electronics",
    price: 1299,
    mrp: 1999,
    rating: 4.2,
    stock: 40,
    image: "/images/powerbank.jpg",
    description: "Fast charging 22.5W power bank with dual USB-C ports and digital display."
  },
  {
    
    name: "43\" Smart LED TV",
    category: "Electronics",
    price: 23999,
    mrp: 32999,
    rating: 4.4,
    stock: 10,
    image: "/images/led-tv.jpg",
    badge: "Best Value",
    description: "4K Ultra HD smart TV with built-in streaming apps and voice remote control."
  },
  {
    
    name: "Men's Running Shoes",
    category: "Fashion",
    price: 1299,
    mrp: 2499,
    rating: 4.0,
    stock: 40,
    image: "/images/men-s-running-shoes.jpg",
    description: "Lightweight breathable running shoes with cushioned sole for daily training."
  },
  {
    
    name: "Women's Denim Jacket",
    category: "Fashion",
    price: 1799,
    mrp: 2999,
    rating: 4.3,
    stock: 18,
    image: "/images/women-s-denim-jacket.jpg",
    description: "Classic denim jacket, unisex fit, machine washable, all-season wear."
  },
  {
    
    name: "Leather Wallet for Men",
    category: "Fashion",
    price: 499,
    mrp: 899,
    rating: 4.0,
    stock: 50,
    image: "/images/leather-wallet.jpg",
    description: "Genuine leather bi-fold wallet with card slots and coin pocket."
  },
  {
    
    name: "Men's Cotton T-Shirt",
    category: "Fashion",
    price: 399,
    mrp: 699,
    rating: 4.1,
    stock: 60,
    image: "/images/men-s-cotton-t-shirt.jpg",
    badge: "Best Value",
    description: "100% cotton crew-neck t-shirt, breathable fabric, available in multiple colors."
  },
  {
    
    name: "Women's Handbag",
    category: "Fashion",
    price: 1599,
    mrp: 2799,
    rating: 4.4,
    stock: 22,
    image: "/images/women-s-handbag.jpg",
    badge: "Trending",
    description: "Spacious tote handbag with adjustable strap, faux leather finish."
  },
  {
    
    name: "Aviator Sunglasses",
    category: "Fashion",
    price: 699,
    mrp: 1299,
    rating: 4.2,
    stock: 35,
    image: "/images/aviator-sunglasses.jpg",
    description: "UV-protected aviator sunglasses with metal frame and polarized lenses."
  },
  {
    
    name: "Men's Formal Shirt",
    category: "Fashion",
    price: 899,
    mrp: 1499,
    rating: 4.0,
    stock: 30,
    image: "/images/men-s-formal-shirt.jpg",
    description: "Slim-fit formal shirt, wrinkle-resistant fabric, perfect for office wear."
  },
  {
    
    name: "Ethnic Kurta Set",
    category: "Fashion",
    price: 1299,
    mrp: 2199,
    rating: 4.5,
    stock: 20,
    image: "/images/ethnic-kurta-set.jpg",
    badge: "New",
    description: "Cotton blend kurta with matching bottoms, ideal for festive occasions."
  },
  {
    
    name: "Analog Fashion Watch",
    category: "Fashion",
    price: 1099,
    mrp: 1999,
    rating: 4.3,
    stock: 25,
    image: "/images/analog-fashion-watch.jpg",
    description: "Stainless steel strap analog watch with scratch-resistant glass dial."
  },
  {
    
    name: "Travel Backpack",
    category: "Fashion",
    price: 1499,
    mrp: 2499,
    rating: 4.4,
    stock: 28,
    image: "/images/travel-backpack.jpg",
    description: "40L water-resistant travel backpack with laptop compartment and multiple pockets."
  },
  {
    
    name: "4-Slice Toaster",
    category: "Home & Kitchen",
    price: 1899,
    mrp: 2599,
    rating: 3.9,
    stock: 22,
    image: "/images/toaster.jpg",
    description: "Stainless steel 4-slice toaster with 6 browning levels and removable crumb tray."
  },
  {
    
    name: "Non-Stick Cookware Set (5pc)",
    category: "Home & Kitchen",
    price: 2499,
    mrp: 3999,
    rating: 4.5,
    stock: 15,
    image: "/images/cookware-set.jpg",
    badge: "Bestseller",
    description: "5-piece non-stick cookware set, induction compatible, includes lids."
  },
  {
    
    name: "Mixer Grinder 750W",
    category: "Home & Kitchen",
    price: 2299,
    mrp: 3299,
    rating: 4.3,
    stock: 20,
    image: "/images/mixer-grinder.jpg",
    description: "750W motor with 3 stainless steel jars, ideal for grinding, blending, and juicing."
  },
  {
    
    name: "Digital Air Fryer",
    category: "Home & Kitchen",
    price: 3999,
    mrp: 5999,
    rating: 4.6,
    stock: 14,
    image: "/images/air-fryer.jpg",
    badge: "Trending",
    description: "4.5L digital air fryer with 8 preset cooking modes, oil-free frying."
  },
  {
    
    name: "Stainless Steel Water Bottle",
    category: "Home & Kitchen",
    price: 399,
    mrp: 699,
    rating: 4.2,
    stock: 55,
    image: "/images/water-bottle.jpg",
    description: "Double-wall insulated bottle, keeps drinks cold for 24 hours and hot for 12 hours."
  },
  {
    
    name: "Cotton Bedsheet Set (King)",
    category: "Home & Kitchen",
    price: 1199,
    mrp: 1999,
    rating: 4.1,
    stock: 30,
    image: "/images/bedsheet-set.jpg",
    description: "100% cotton king-size bedsheet with 2 pillow covers, breathable and soft."
  },
  {
    
    name: "LED Table Lamp",
    category: "Home & Kitchen",
    price: 699,
    mrp: 1199,
    rating: 4.0,
    stock: 25,
    image: "/images/table-lamp.jpg",
    description: "Adjustable brightness LED table lamp with USB charging port, eye-care lighting."
  },
  {
    
    name: "Wooden Wall Clock",
    category: "Home & Kitchen",
    price: 899,
    mrp: 1499,
    rating: 4.3,
    stock: 20,
    image: "/images/wall-clock.jpg",
    description: "Silent sweep wooden wall clock, minimalist design, battery operated."
  },
  {
    
    name: "Robotic Vacuum Cleaner",
    category: "Home & Kitchen",
    price: 12999,
    mrp: 17999,
    rating: 4.4,
    stock: 10,
    image: "/images/robotic-vacuum.jpg",
    badge: "New",
    description: "Smart robotic vacuum with app control, auto-charging, and strong suction power."
  },
  {
    
    name: "Induction Pressure Cooker",
    category: "Home & Kitchen",
    price: 1799,
    mrp: 2499,
    rating: 4.5,
    stock: 18,
    image: "/images/pressure-cooker.jpg",
    description: "5L induction-compatible pressure cooker with safety valve and ergonomic handles."
  },
  {
    
    name: "Fiction Bestseller Novel",
    category: "Books",
    price: 349,
    mrp: 499,
    rating: 4.6,
    stock: 60,
    image: "/images/fiction-novel.jpg",
    badge: "Bestseller",
    description: "A gripping bestselling fiction novel, paperback edition."
  },
  {
    
    name: "Self-Help Motivation Book",
    category: "Books",
    price: 299,
    mrp: 449,
    rating: 4.4,
    stock: 45,
    image: "/images/self-help-book.jpg",
    description: "Practical strategies to build habits, boost productivity, and stay motivated."
  },
  {
    
    name: "Historical Biography",
    category: "Books",
    price: 399,
    mrp: 599,
    rating: 4.5,
    stock: 30,
    image: "/images/biography-book.jpg",
    description: "A deeply researched biography chronicling a remarkable historical figure's life."
  },
  {
    
    name: "Easy Home Cookbook",
    category: "Books",
    price: 449,
    mrp: 699,
    rating: 4.3,
    stock: 25,
    image: "/images/cookbook.jpg",
    description: "Simple, delicious recipes for everyday home cooking, beginner friendly."
  },
  {
    
    name: "Children's Picture Book",
    category: "Books",
    price: 249,
    mrp: 399,
    rating: 4.6,
    stock: 50,
    image: "/images/children-book.jpg",
    description: "Colorfully illustrated picture book perfect for early readers ages 3-7."
  },
  {
    
    name: "Mystery Thriller Novel",
    category: "Books",
    price: 349,
    mrp: 549,
    rating: 4.5,
    stock: 35,
    image: "/images/mystery-book.jpg",
    badge: "Trending",
    description: "A page-turning mystery thriller with unexpected twists till the last chapter."
  },
  {
    
    name: "Science Fiction Epic",
    category: "Books",
    price: 399,
    mrp: 599,
    rating: 4.4,
    stock: 28,
    image: "/images/science-fiction-book.jpg",
    description: "An expansive sci-fi saga exploring distant worlds and the future of humanity."
  },
  {
    
    name: "Poetry Collection",
    category: "Books",
    price: 299,
    mrp: 449,
    rating: 4.2,
    stock: 20,
    image: "/images/poetry-book.jpg",
    description: "A curated collection of contemporary poems exploring love, loss, and hope."
  },
  {
    
    name: "Business Strategy Book",
    category: "Books",
    price: 449,
    mrp: 699,
    rating: 4.3,
    stock: 22,
    image: "/images/business-book.jpg",
    description: "Insightful frameworks for building and scaling a modern business."
  },
  {
    
    name: "Graphic Novel Comic",
    category: "Books",
    price: 349,
    mrp: 549,
    rating: 4.5,
    stock: 30,
    image: "/images/graphic-novel.jpg",
    description: "A visually striking graphic novel with an action-packed storyline."
  },
  {
    
    name: "Kids Learning Puzzle Set",
    category: "Toys",
    price: 599,
    mrp: 999,
    rating: 4.1,
    stock: 30,
    image: "/images/kids-puzzle.jpg",
    description: "Educational wooden puzzle set for kids aged 3+, improves motor skills."
  },
  {
    
    name: "Remote Control Racing Car",
    category: "Toys",
    price: 1299,
    mrp: 1999,
    rating: 4.3,
    stock: 25,
    image: "/images/remote-control-car.jpg",
    badge: "Bestseller",
    description: "High-speed remote control racing car with rechargeable battery, ages 6+."
  },
  {
    
    name: "Building Blocks Set",
    category: "Toys",
    price: 899,
    mrp: 1399,
    rating: 4.5,
    stock: 35,
    image: "/images/building-blocks.jpg",
    description: "500-piece creative building blocks set, compatible with major brick brands."
  },
  {
    
    name: "Superhero Action Figure",
    category: "Toys",
    price: 499,
    mrp: 799,
    rating: 4.2,
    stock: 40,
    image: "/images/action-figure.jpg",
    description: "Poseable superhero action figure with accessories, great for imaginative play."
  },
  {
    
    name: "Wooden Doll House",
    category: "Toys",
    price: 1899,
    mrp: 2799,
    rating: 4.6,
    stock: 15,
    image: "/images/doll-house.jpg",
    badge: "Trending",
    description: "3-level wooden doll house with furniture set, encourages creative play."
  },
  {
    
    name: "Family Board Game",
    category: "Toys",
    price: 699,
    mrp: 1099,
    rating: 4.4,
    stock: 28,
    image: "/images/board-game.jpg",
    description: "Fun strategy board game for the whole family, 2-6 players, ages 8+."
  },
  {
    
    name: "Soft Plush Teddy Bear",
    category: "Toys",
    price: 449,
    mrp: 699,
    rating: 4.5,
    stock: 50,
    image: "/images/teddy-bear.jpg",
    description: "Super-soft huggable teddy bear, 12 inches, safe for all ages."
  },
  {
    
    name: "Kids Drawing & Art Kit",
    category: "Toys",
    price: 549,
    mrp: 899,
    rating: 4.3,
    stock: 32,
    image: "/images/art-kit.jpg",
    description: "Complete art kit with crayons, sketch pad, watercolors, and brushes."
  },
  {
    
    name: "Rubik's Speed Cube",
    category: "Toys",
    price: 349,
    mrp: 599,
    rating: 4.4,
    stock: 45,
    image: "/images/rubiks-cube.jpg",
    description: "Smooth-turning speed cube for beginners and competitive solvers alike."
  },
  {
    
    name: "Kids Tricycle",
    category: "Toys",
    price: 2499,
    mrp: 3499,
    rating: 4.2,
    stock: 18,
    image: "/images/kids-tricycle.jpg",
    description: "Sturdy tricycle with safety harness and storage basket, ages 2-5."
  },
  {
    
    name: "Yoga Mat with Carry Strap",
    category: "Sports",
    price: 699,
    mrp: 1199,
    rating: 4.3,
    stock: 35,
    image: "/images/yoga-mat.jpg",
    description: "Anti-slip 6mm yoga mat, eco-friendly material, includes carry strap."
  },
  {
    
    name: "Cricket Bat (English Willow)",
    category: "Sports",
    price: 3499,
    mrp: 4999,
    rating: 4.5,
    stock: 12,
    image: "/images/cricket-bat.jpg",
    badge: "Bestseller",
    description: "Premium English willow cricket bat, lightweight with a large sweet spot."
  },
  {
    
    name: "Football Size 5",
    category: "Sports",
    price: 799,
    mrp: 1299,
    rating: 4.2,
    stock: 30,
    image: "/images/football.jpg",
    description: "Match-quality size 5 football with durable synthetic leather cover."
  },
  {
    
    name: "Badminton Racket Set",
    category: "Sports",
    price: 1099,
    mrp: 1799,
    rating: 4.3,
    stock: 25,
    image: "/images/badminton-racket.jpg",
    description: "Set of 2 aluminum badminton rackets with 3 shuttlecocks and carry bag."
  },
  {
    
    name: "Adjustable Dumbbells Set",
    category: "Sports",
    price: 2999,
    mrp: 4499,
    rating: 4.6,
    stock: 15,
    image: "/images/dumbbells.jpg",
    badge: "New",
    description: "Pair of adjustable dumbbells, 2-20kg range, space-saving home gym essential."
  },
  {
    
    name: "Skipping Rope",
    category: "Sports",
    price: 249,
    mrp: 399,
    rating: 4.1,
    stock: 50,
    image: "/images/skipping-rope.jpg",
    description: "Adjustable length skipping rope with ball-bearing handles for smooth spins."
  },
  {
    
    name: "Cycling Helmet",
    category: "Sports",
    price: 1199,
    mrp: 1899,
    rating: 4.4,
    stock: 22,
    image: "/images/cycling-helmet.jpg",
    description: "Lightweight ventilated cycling helmet with adjustable fit dial, CPSC certified."
  },
  {
    
    name: "Gym Workout Gloves",
    category: "Sports",
    price: 399,
    mrp: 699,
    rating: 4.2,
    stock: 35,
    image: "/images/workout-gloves.jpg",
    description: "Breathable padded workout gloves with wrist support for weightlifting."
  },
  {
    
    name: "Resistance Bands Set",
    category: "Sports",
    price: 599,
    mrp: 999,
    rating: 4.3,
    stock: 40,
    image: "/images/resistance-bands.jpg",
    badge: "Trending",
    description: "Set of 5 resistance bands with varying tension levels, ideal for home workouts."
  },

  {
    
    name: "Swimming Goggles",
    category: "Sports",
    price: 349,
    mrp: 599,
    rating: 4.1,
    stock: 30,
    image: "/images/swimming-goggles.jpg",
    description: "Anti-fog UV-protected swimming goggles with adjustable strap."
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to MongoDB for seeding...")
    await Product.deleteMany({})
    console.log("Cleared existing products")
    await Product.insertMany(products)
    console.log("Inserted 70 products successfully")
    process.exit(0)
  } catch (err) {
    console.error("Seeding failed:", err.message)
    process.exit(1)
  }
}

seed()
