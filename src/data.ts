import { Product, BlogPost, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'titan-laptop',
    name: 'Laptop Titan Laptop',
    category: 'gaming-laptops',
    price: 1999.99,
    originalPrice: 2499.99,
    rating: 5,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=500&q=80',
    description: 'The ultimate gaming powerhouse. Dominate any battlefield with cutting edge Core Ultra 9 architecture and RTX 4090 extreme power.',
    features: [
      'NVIDIA GeForce RTX 4090 (16GB VRAM)',
      'Intel Core Ultra 9 185H (16 Cores, up to 5.1GHz)',
      '16.0" QHD+ 240Hz Mini-LED Display',
      'Advanced Vapor Chamber LiquiLiquid Cooling',
      'CNC Aluminum Framework with Cyber-Glow Perimeter'
    ],
    specs: {
      CPU: 'Intel Core Ultra 9 185H',
      GPU: 'NVIDIA GeForce RTX 4090 Laptop GPU (175W)',
      RAM: '32GB LPDDR5X (Upgradable to 64GB)',
      Storage: '2TB NVMe PCIe 4.0 SSD (Dual M.2 Slot)',
      Display: '16.0" QHD+ (2560x1600) 240Hz, 100% DCI-P3, 1000 nits',
      Weight: '2.1 kg (4.63 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-pulse-15',
    name: 'Laptop Pulse Creator 15',
    category: 'gaming-laptops',
    price: 1499.99,
    originalPrice: 1699.99,
    rating: 4.8,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=500&q=80',
    description: 'Designed for supreme developer compilation speeds and exquisite color accuracy. Powered by AMD Ryzen 9 and a gorgeous 120Hz liquid display tech.',
    features: [
      'AMD Ryzen 9 AI (16 Cores, up to 5.2GHz)',
      'NVIDIA GeForce RTX 4070 (8GB VRAM)',
      '15.6" OLED 3K Color-Calibrated Display',
      'Liquid Metal Cooling Buffer',
      'Thin 14.5mm profile with CNC Chassis'
    ],
    specs: {
      CPU: 'AMD Ryzen 9 8945HS',
      GPU: 'NVIDIA GeForce RTX 4070 Laptop GPU (115W)',
      RAM: '32GB Dual-Channel LPDDR5X (Pinned)',
      Storage: '1TB NVMe PCIe 4.0 SSD',
      Display: '15.6" 3K (2880x1620) OLED, 120Hz, 100% sRGB',
      Weight: '1.65 kg (3.64 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-apex-17',
    name: 'Laptop Apex 17 Extrema',
    category: 'gaming-laptops',
    price: 2299.99,
    originalPrice: 2699.99,
    rating: 4.9,
    reviewsCount: 68,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=500&q=80',
    description: 'The pinnacle of computational power. Dual-cooling systems matched with Intel Core Ultra 9 Extreme and dual storage bays for maximum capabilities.',
    features: [
      'Intel Core Ultra 9 Extreme 185HX (24 Cores)',
      'NVIDIA GeForce RTX 4095 Max-Q (16GB VRAM)',
      '17.3" UHD+ 144Hz Mini-LED Matrix',
      'Dual Vapor Chambers with Jet-Exhaust vents',
      'Mechanical Cherry MX Ultra-Low Profile switches integrated'
    ],
    specs: {
      CPU: 'Intel Core Ultra 9 185HX',
      GPU: 'NVIDIA GeForce RTX 4095 Laptop GPU (185W Peak)',
      RAM: '64GB DDR5 XMP (6000MHz)',
      Storage: '4TB (Dual 2TB NVMe PCIe 4.0 SSD in RAID 0)',
      Display: '17.3" UHD+ (3840x2400) Mini-LED, 144Hz, HDR 1000',
      Weight: '2.6 kg (5.73 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-orbit-13',
    name: 'Laptop Orbit 13 Slim',
    category: 'ultrabooks',
    price: 999.99,
    originalPrice: 1199.99,
    rating: 4.7,
    reviewsCount: 53,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=500&q=80',
    description: 'Maximum portability without sacrificing performance. Features an all-silicon thermal chassis design and high efficiency battery.',
    features: [
      'Intel Core Ultra 5 Processor (12 Cores)',
      'Intel Arc Integrated Graphics',
      '13.3" IPS Quad-HD Infinite-Edge Display',
      'Silent fanless chamber design',
      'Up to 24-hour video playback endurance'
    ],
    specs: {
      CPU: 'Intel Core Ultra 5 125U',
      GPU: 'Intel Arc Graphics',
      RAM: '16GB LPDDR5X (5200MHz)',
      Storage: '512GB PCIe 4.0 NVMe SSD',
      Display: '13.3" QHD (2560x1600) IPS, 60Hz, 400 nits',
      Weight: '0.99 kg (2.18 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-vector-16',
    name: 'Laptop Vector 16 Pro',
    category: 'gaming-laptops',
    price: 1799.99,
    originalPrice: 1999.99,
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=500&q=80',
    description: 'Precision engineered for raw compute and latency-free competitive gaming. Incorporates the advanced Vector thermal flow grid with dual-exhaust structures.',
    features: [
      'Intel Core i9-14900HX (24 Cores, up to 5.8GHz)',
      'NVIDIA GeForce RTX 4080 (12GB VRAM)',
      '16.0" QHD+ 165Hz Fluid-Motion Panel',
      'Advanced Thermal Phase-Change Honeycomb composite',
      'Per-key Dynamic Aura RGB with precision tactile domes'
    ],
    specs: {
      CPU: 'Intel Core i9-14900HX',
      GPU: 'NVIDIA GeForce RTX 4080 Laptop GPU (150W)',
      RAM: '32GB DDR5 Dual-Path (5600MHz)',
      Storage: '2TB NVMe PCIe 4.0 Pro SSD',
      Display: '16.0" QHD+ (2560x1600) IPS, 165Hz, G-Sync, 500 nits',
      Weight: '2.25 kg (4.96 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-stealth-14',
    name: 'Laptop Stealth Carbon 14',
    category: 'ultrabooks',
    price: 1249.99,
    originalPrice: 1399.99,
    rating: 4.9,
    reviewsCount: 37,
    image: 'https://cdn.mos.cms.futurecdn.net/v2/t:0,l:250,cw:1600,ch:900,q:80,w:1600/rHhsL6ozhggxXJANWRz5Hb.jpg',
    description: 'Forged from aircraft-grade carbon fiber composite. Elegant, compact, and packed with incredible multi-threaded performance and an immersive virtual surround sound stage.',
    features: [
      'AMD Ryzen 7 8840U (8 Cores, Liquid Metal Cooled)',
      'Radeon 780M High Performance Integrated Graphics',
      '14.0" 2.8K 120Hz OLED Infinity Display',
      'Advanced carbon fiber chassis weighing only 1.1kg',
      'FastCharge Engine (60% capacity replenished in 30 minutes)'
    ],
    specs: {
      CPU: 'AMD Ryzen 7 8840U (High-Efficiency)',
      GPU: 'AMD Radeon 780M (Integrated Ray-Tracing)',
      RAM: '16GB Integrated LPDDR5X (6400MHz)',
      Storage: '1TB Ultra-Fast PCIe 4.0 NVMe SSD',
      Display: '14.0" 2.8K (2880x1800) OLED, 120Hz, 100% DCI-P3',
      Weight: '1.1 kg (2.42 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-rog-zephyrus-g16',
    name: 'ROG Zephyrus G16',
    category: 'gaming-laptops',
    price: 1999.99,
    originalPrice: 2249.99,
    rating: 4.9,
    reviewsCount: 145,
    image: 'https://cdn.mos.cms.futurecdn.net/FUi2wwNdyFSwShZZ7LaqWf.jpg',
    description: 'Where artistry meets raw power. An ultra-slim gaming chassis with a stunning ROG Nebula Display and desktop-class GPU performance at just 1.85kg.',
    features: [
      'AMD Ryzen AI 9 HX 370 (12 Cores, Strix Point)',
      'NVIDIA GeForce RTX 4080 Laptop GPU (120W)',
      '16" QHD+ 240Hz OLED ROG Nebula Display',
      'Slash Lighting LED system on lid',
      'MUX Switch + NVIDIA Advanced Optimus'
    ],
    specs: {
      CPU: 'AMD Ryzen AI 9 HX 370 (Strix Point)',
      GPU: 'NVIDIA GeForce RTX 4080 (12GB GDDR6, 120W TGP)',
      RAM: '32GB LPDDR5X (7500MHz)',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Display: '16.0" QHD+ (2560x1600) OLED, 240Hz, 100% DCI-P3',
      Weight: '1.85 kg (4.08 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-macbook-pro-16-m4',
    name: 'MacBook Pro 16" M4 Pro',
    category: 'ultrabooks',
    price: 2499.99,
    originalPrice: 2499.99,
    rating: 4.9,
    reviewsCount: 312,
    image: 'https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Pro_16_2024_M4_Pro/IMG_7593.JPG',
    description: 'Unmatched performance for professionals. The M4 Pro chip delivers extraordinary CPU and GPU performance with industry-leading power efficiency.',
    features: [
      'Apple M4 Pro chip (14-core CPU, 20-core GPU)',
      '24GB Unified Memory',
      '16.2" Liquid Retina XDR Display, 120Hz ProMotion',
      'Up to 22 hours battery life',
      'Three Thunderbolt 5 ports'
    ],
    specs: {
      CPU: 'Apple M4 Pro (14-core)',
      GPU: 'Apple M4 Pro (20-core GPU)',
      RAM: '24GB Unified Memory',
      Storage: '512GB Apple SSD',
      Display: '16.2" Liquid Retina XDR, 3456x2234, 120Hz',
      Weight: '2.14 kg (4.71 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-probook-15',
    name: 'ProBook Ultra 15',
    category: 'ultrabooks',
    price: 1249.99,
    originalPrice: 1399.99,
    rating: 4.9,
    reviewsCount: 37,
    image: 'https://ajwsrhqwagkjqvmqophy.supabase.co/storage/v1/object/public/store-assets/products/1780925363702-rrphpe.png',
    description: '14-inch models start around 1.37 kg and are approximately 19.95mm thin; 16-inch models start around 1.74 kg.',
    features: [
      'AMD Ryzen 7 8840U (8 Cores, Liquid Metal Cooled)',
      'Radeon 780M High Performance Integrated Graphics',
      '14.0" 2.8K 120Hz OLED Infinity Display',
      'Advanced carbon fiber chassis weighing only 1.1kg',
      'FastCharge Engine (60% capacity replenished in 30 minutes)'
    ],
    specs: {
      CPU: 'AMD Ryzen 7 8840U (High-Efficiency)',
      GPU: 'AMD Radeon 780M (Integrated Ray-Tracing)',
      RAM: '16GB Integrated LPDDR5X (6400MHz)',
      Storage: '1TB Ultra-Fast PCIe 4.0 NVMe SSD',
      Display: '14.0" 2.8K (2880x1800) OLED, 120Hz, 100% DCI-P3',
      Weight: '1.1 kg (2.42 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-razer-blade-16-2024',
    name: 'Razer Blade 16 (2024)',
    category: 'gaming-laptops',
    price: 2799.99,
    originalPrice: 2999.99,
    rating: 4.7,
    reviewsCount: 98,
    image: 'https://blog.bestbuy.ca/wp-content/uploads/2024/05/Razer-Blade-16-hero-with-controller.jpg',
    description: 'The ultimate gaming laptop. A dual-mode display that switches between 4K 60Hz and FHD 240Hz, wrapped in a precision CNC-machined aluminum chassis.',
    features: [
      'Intel Core i9-14900HX (24 Cores)',
      'NVIDIA GeForce RTX 4090 Laptop GPU (150W)',
      '16" Dual-Mode Mini LED Display (4K/240Hz)',
      'Per-key RGB keyboard (Razer Chroma)',
      'Vapor chamber cooling system'
    ],
    specs: {
      CPU: 'Intel Core i9-14900HX (24-core)',
      GPU: 'NVIDIA GeForce RTX 4090 (16GB GDDR6, 150W TGP)',
      RAM: '32GB DDR5 5600MHz',
      Storage: '2TB PCIe 5.0 NVMe SSD',
      Display: '16.0" Dual-Mode Mini LED, 3840x2400 / 1920x1200, 4K60/FHD240Hz',
      Weight: '2.19 kg (4.83 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-asus-tuf-gaming-a16',
    name: 'ASUS TUF Gaming A16',
    category: 'gaming-laptops',
    price: 1099.99,
    originalPrice: 1299.99,
    rating: 4.5,
    reviewsCount: 267,
    image: 'https://sunnkingstorage.blob.core.windows.net/ebay/20cfa4a6-c2fc-4763-8075-8846e84dbfb7.jpg',
    description: 'Tough. Fast. Relentless. The TUF Gaming A16 brings MIL-STD-810H durability and serious AMD gaming performance to those who demand more for less.',
    features: [
      'AMD Ryzen 9 7945HX (16 Cores)',
      'NVIDIA GeForce RTX 4070 Laptop GPU (140W)',
      '16" FHD+ IPS Display, 165Hz',
      'MIL-STD-810H military-grade durability',
      'TUF Gaming anti-ghosting keyboard'
    ],
    specs: {
      CPU: 'AMD Ryzen 9 7945HX (16-core)',
      GPU: 'NVIDIA GeForce RTX 4070 (8GB GDDR6, 140W TGP)',
      RAM: '16GB DDR5 4800MHz',
      Storage: '512GB PCIe 4.0 NVMe SSD',
      Display: '16.0" 1920x1200 IPS, 165Hz, 62.5% sRGB',
      Weight: '2.30 kg (5.07 lbs)'
    },
    isNew: false
  },
  {
    id: 'Laptop-hp-omen-transcend-16',
    name: 'HP OMEN Transcend 16',
    category: 'gaming-laptops',
    price: 1749.99,
    originalPrice: 1949.99,
    rating: 4.6,
    reviewsCount: 89,
    image: 'https://external-preview.redd.it/hp-omen-transcend-16-2024-laptop-review-an-rtx-4070-gaming-v0-tzUspq-_xBzbOuQqV1H6Lz4yZDPZH_ALru7wgrjglm8.jpg?width=1080&crop=smart&auto=webp&s=fd660f843674dc3e6d1e707e8eeeb8e2b933e145',
    description: 'Gaming performance without the compromise. HP\'s thinnest OMEN ever features a Mini LED display and whisper-quiet cooling in a svelte aluminum chassis.',
    features: [
      'Intel Core i9-14900HX (24 Cores)',
      'NVIDIA GeForce RTX 4070 Laptop GPU (115W)',
      '16" QHD+ Mini LED Display, 240Hz',
      'OMEN Tempest Cooling with liquid metal',
      'MUX Switch + NVIDIA Advanced Optimus'
    ],
    specs: {
      CPU: 'Intel Core i9-14900HX (24-core)',
      GPU: 'NVIDIA GeForce RTX 4070 (8GB GDDR6, 115W TGP)',
      RAM: '32GB DDR5 5600MHz',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Display: '16.0" 2560x1600 Mini LED, 240Hz, 100% DCI-P3',
      Weight: '2.00 kg (4.41 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-asus-tuf-gaming-f15',
    name: 'ASUS TUF Gaming F15',
    category: 'gaming-laptops',
    price: 849.99,
    originalPrice: 999.99,
    rating: 4.4,
    reviewsCount: 389,
    image: 'https://acrotech.com.ph/cdn/shop/files/DISCOUNTEDCASHPRICE.png?v=1736579808',
    description: 'Maximum gaming value. The TUF Gaming F15 packs a 144Hz display and capable RTX graphics into one of the most affordable and durable gaming laptops on the market.',
    features: [
      'Intel Core i7-13700H (14 Cores)',
      'NVIDIA GeForce RTX 4060 Laptop GPU (95W)',
      '15.6" FHD IPS Display, 144Hz',
      'MIL-STD-810H certified chassis',
      'Self-cleaning thermal system'
    ],
    specs: {
      CPU: 'Intel Core i7-13700H (14-core)',
      GPU: 'NVIDIA GeForce RTX 4060 (8GB GDDR6, 95W TGP)',
      RAM: '16GB DDR4 3200MHz',
      Storage: '512GB PCIe 3.0 NVMe SSD',
      Display: '15.6" 1920x1080 IPS, 144Hz, 72% NTSC',
      Weight: '2.20 kg (4.85 lbs)'
    },
    isNew: false
  },
  {
    id: 'MSI Titan GT77 HX',
    name: 'MSI Titan GT77 HX',
    category: 'gaming-laptops',
    price: 2499.99,
    originalPrice: 2899.99,
    rating: 5.0,
    reviewsCount: 14,
    image: 'https://cloudfront-us-east-1.images.arcpublishing.com/copesa/ZWZOUI45DFEPFI422AHGQDAICA.jpeg',
    description: 'The futuristic ultimate command center. Features a primary mini-LED screen paired with a secondary lifting touch display for multitasking and visual developer debugging streams.',
    features: [
      'Intel Core Ultra 9 185H (16 Cores, up to 5.1GHz)',
      'NVIDIA GeForce RTX 4080 (12GB VRAM @ 145W)',
      'Dual displays: 16" Mini-LED + 14" Interactive Touchscreen Panel',
      'Active Aerodynamic System Plus 2.0 airflow lift design',
      'Precision digital stylus inputs supported'
    ],
    specs: {
      CPU: 'Intel Core Ultra 9 185H',
      GPU: 'NVIDIA GeForce RTX 4080 Laptop GPU',
      RAM: '32GB LPDDR5X (6400MHz Dual-Channel)',
      Storage: '2TB PCIe 4.0 NVMe SSD',
      Display: 'Primary: 16" Mini-LED (2560x1600, 240Hz, HDR 1000) // Secondary: 14.1" Touch Stream (3840x1100)',
      Weight: '2.5 kg (5.51 lbs)'
    },
    isNew: true
  },
  {
    id: 'Laptop-msi-stealth-16-studio',
    name: 'MSI Stealth 16 Studio',
    category: 'gaming-laptops',
    price: 2299.99,
    originalPrice: 2599.99,
    rating: 4.7,
    reviewsCount: 112,
    image: 'https://blog.bestbuy.ca/wp-content/uploads/2023/06/MSI-Stealth-16-Studio-laptop-review-banner-jpg.webp',
    description: 'Where creative professionals thrive. An ultra-thin studio powerhouse with a stunning QHD+ OLED display and workstation-class GPU in a sleek all-black chassis.',
    features: [
      'Intel Core i9-13900H (14 Cores)',
      'NVIDIA GeForce RTX 4070 Laptop GPU (100W)',
      '16" QHD+ OLED Display, 120Hz',
      'Thunderbolt 4 + USB4 connectivity',
      'MSI Center AI-powered performance tuning'
    ],
    specs: {
      CPU: 'Intel Core i9-13900H (14-core)',
      GPU: 'NVIDIA GeForce RTX 4070 (8GB GDDR6, 100W TGP)',
      RAM: '32GB DDR5 4800MHz',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Display: '16.0" 2560x1600 OLED, 120Hz, 100% DCI-P3',
      Weight: '1.99 kg (4.39 lbs)'
    },
    isNew: true
  },
   {
    id: 'Laptop-asus-rog-flow-x16',
    name: 'ASUS ROG Flow X16',
    category: 'gaming-laptops',
    price: 1999.99,
    originalPrice: 2199.99,
    rating: 4.6,
    reviewsCount: 119,
    image: 'https://dlcdnwebimgs.asus.com/files/media/C2118EAC-69AE-4260-AC1D-D574E9575F17/v1/img/ksp/wifi.jpg',
    description: 'The gaming convertible reimagined. Flip, game, create — the ROG Flow X16 is a 360-degree 2-in-1 powerhouse with a stunning QHD+ ROG Nebula Display.',
    features: [
      'AMD Ryzen 9 7940HS (8 Cores)',
      'NVIDIA GeForce RTX 4070 Laptop GPU (100W)',
      '16" QHD+ IPS 165Hz ROG Nebula Display, Touch',
      '360-degree hinge convertible design',
      'ROG XG Mobile eGPU compatible'
    ],
    specs: {
      CPU: 'AMD Ryzen 9 7940HS (8-core)',
      GPU: 'NVIDIA GeForce RTX 4070 (8GB GDDR6, 100W TGP)',
      RAM: '32GB LPDDR5 6400MHz',
      Storage: '1TB PCIe 4.0 NVMe SSD',
      Display: '16.0" 2560x1600 IPS Touch, 165Hz, 100% DCI-P3',
      Weight: '2.10 kg (4.63 lbs)'
    },
    isNew: false
  },
  {
    id: 'aurora-headset',
    name: 'Aurora Gaming Headset',
    category: 'peripherals',
    price: 149.99,
    originalPrice: 179.99,
    rating: 4.8,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=500&q=80',
    description: 'Immersive spatial audio headset with dynamic active noise cancellation and glowing custom RGB rings.',
    features: [
      '50mm Custom Neodymium Drivers',
      'Advanced 3D Spatial Position Audio',
      'Hybrid ANC with Talk-Through Mode',
      'Detachable Broadcast-Grade Condenser Mic',
      'Ultra-soft CoolGel Ear Cushions'
    ],
    specs: {
      Drivers: '50mm Custom-tuned Neodymium',
      Frequency: '12Hz - 28,000Hz',
      Connection: 'Lag-Free 2.4GHz Wireless / Bluetooth 5.3 / Type-C',
      Battery: 'Up to 45 Hours (RGB Off) / 30 Hours (RGB On)',
      Weight: '290g'
    }
  },
  {
    id: 'fusion-keyboard',
    name: 'Fusion Mechanical Keyboard',
    category: 'peripherals',
    price: 149.59,
    originalPrice: 199.99,
    rating: 4.9,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80',
    description: 'Hot-swappable tri-mode mechanical keyboard customized with glowing tactical keycaps and custom-dampened soundboards.',
    features: [
      'Hot-Swappable 5-Pin Sockets',
      'Tri-Mode Wireless (2.4G / BT5.1 / Wired USB-C)',
      'Double-shot PBT Cyberpunk Accent Keycaps',
      'Gasket Mount Design with IXPE Switch Pads',
      'Interactive Custom OLED Screen'
    ],
    specs: {
      Layout: '75% Compact (82 Keys)',
      Switches: 'Gateron Custom Magnetic / Gateron Brown Tactiles',
      Material: 'CNC Anodized Aluminium Top Shell',
      Dampening: 'PORON Foam Case Dampener & Silicone Base Pad',
      Backlight: 'South-facing RGB with Custom Aurora Presets'
    }
  },
  {
    id: 'swift-mouse',
    name: 'Swift Wireless Mouse',
    category: 'peripherals',
    price: 149.99,
    originalPrice: 169.99,
    rating: 4.7,
    reviewsCount: 84,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80',
    description: 'Stripped for ultimate velocity. At just 54 grams, Swift is equipped with a class-leading optical sensor and hybrid ceramic gliders.',
    features: [
      'Ultralight weight of 54g with Zero-Flex structure',
      'Menghong 26K PixArt Optical Sensor',
      'Ultra-durable Optical Switches (90M Clicks)',
      '8000Hz Ultra-Polling Rate capability',
      'Premium Ceramic Mouse Feet'
    ],
    specs: {
      Sensor: 'PixArt PAW3395 (26,000 DPI, 650 IPS)',
      Polling: 'True 4000Hz Wireless / 8000Hz Wired',
      Clicks: 'Menghong V2 Optical Switches',
      Battery: 'Up to 80 Hours on 1K polling',
      Weight: '54 grams'
    }
  },
  {
    id: 'ultrabook-pro',
    name: 'Volt Ultrabook 14',
    category: 'ultrabooks',
    price: 1299.99,
    rating: 4.6,
    reviewsCount: 72,
    image: 'https://hp.widen.net/content/nkglxpkgoa/png/nkglxpkgoa.png?w=800&h=600&dpi=72&color=ffffff00',
    description: 'All-day endurance meets thin-and-light craftsmanship. An elegant carbon weave frame featuring a gorgeous 3K OLED touch display.',
    features: [
      'Thin profile of 11.9mm & 1.1kg body',
      '14-inch 3K 120Hz Infinite OLED Display',
      'Intel Core Ultra 7 Processor with Built-in AI NPU',
      '20-Hour Ultra-Long Endurance Battery',
      'Military Grade MIL-STD 810H Certified Durability'
    ],
    specs: {
      Display: '14" 3K (2880x1800) OLED Touchscreen, 120Hz',
      CPU: 'Intel Core Ultra 7 155H',
      RAM: '16GB Dual-Channel LPDDR5X',
      Storage: '1TB NVMe Gen4 SSD',
      Battery: '75Wh High Density Li-Polymer'
    }
  },
  {
    id: 'ga-charger',
    name: 'Volt GaN Transparent Charger',
    category: 'accessories',
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80',
    description: 'Uncompromising power in a transparent cyberpunk pocket-sized package. Charge three intense devices simultaneously under safe thermal watch.',
    features: [
      '140W Peak USB Power Delivery 3.1 output',
      'GaN V5 Advanced Semiconductor architecture',
      'Dual USB-C and Single USB-A charging ports',
      'Real-time power reading OLED display',
      'ThermalGuard 2.0 active security system'
    ],
    specs: {
      Output: '140W Max (Single port PD 3.1)',
      Ports: '2x USB-C, 1x USB-A',
      Tech: 'GaN (Gallium Nitride) Semiconductors',
      Dimensions: '75 x 43 x 30 mm',
      Security: 'Active overvoltage, overcurrent, and static shields'
    }
  },
  {
    id: 'tactical-sling',
    name: 'Aero Tech Sling Bag',
    category: 'accessories',
    price: 119.99,
    rating: 4.9,
    reviewsCount: 46,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=500&q=80',
    description: 'Weatherproof tactical canvas engineered to wrap and defend your essential everyday development gear.',
    features: [
      'Heavy-duty X-Pac weatherproof military sailcloth',
      'Integrated Fidlock magnetic fast-release V-Buckles',
      'Padded layout tailored for tablets and 14" ultrabooks',
      'Secret back pocket for documents or airtags',
      'Full-body ergonomic stabilizer auxiliary strap'
    ],
    specs: {
      Capacity: '8 Liters volume space',
      Material: 'X-Pac VX21 Slate Grey Waterproof laminate',
      Buckles: 'Fidlock V-Buckle 25 magnetic',
      LaptopLimit: 'Fits up to standard 14" slim laptops'
    }
  },
  {
    id: 'quantum-stand',
    name: 'Quantum Ergonomic Stand',
    category: 'accessories',
    price: 79.99,
    originalPrice: 89.99,
    rating: 4.5,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80',
    description: 'CNC machined sandblasted aluminum stand featuring heavy 360 rotation bearings and satisfying adjustment clicks.',
    features: [
      'Fluid 360-degree rotation base with tactical clicking feedback',
      'Full dual-axis height and posture elevation controls',
      'Heavy solid steel base prevents tip-over securely',
      'Silicone non-slip protectors prevent table and tech scratches',
      'Hollow-carved heat dispersal back exhaust window'
    ],
    specs: {
      Material: '6000-Series Aircraft Anodized Aluminium',
      MaxLoad: 'Up to 10kg (22 lbs) supports heavy workstations',
      Angles: '0° to 180° dual-axis versatility'
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Tech Review - Laptop Reviews',
    category: 'Tech Review',
    summary: 'A deep comparative teardown of Menghong\'s Titan cooling performance under intensive thermal stress.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=400&q=80',
    date: 'June 14, 2026',
    readTime: '5 min read',
    content: `When dealing with RTX 4095 class mobile graphics, traditional chassis design encounters severe thermal throttling limits. In this deep dive, we rip apart the internal layout of Menghong\'s cooling frame. By replacing custom thermal pads with specialized liquid-metal blocks and utilizing an expansive dual Vapor Chamber structure, the Titan achieves 20% higher clock sustain than rivals without exceeding 76°C. We conduct extensive standard synthetic benchmarks and triple-A stress titles to verify the ultimate cooling threshold.`
  },
  {
    id: 'blog-2',
    title: 'Laptop Laptop 5 Guide',
    category: 'Tech Review',
    summary: 'An advanced configuration manual to maximize battery and throttle schedules on mobile OLED workstations.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=400&q=80',
    date: 'June 10, 2026',
    readTime: '8 min read',
    content: `Intel Ultra chipsets include highly advanced low-power E-cores designed to operate background services. However, standard OS schedulers often push light tasks onto full Power cores, draining batteries. This systematic handbook lists command line and firmware tweaks to guide scheduling priorities. It covers setting strict core affinity maps for terminal applications, undervolting margins, and configuring custom thermal loops to push thin-and-light laptop limits up to 22 actual operating hours.`
  },
  {
    id: 'blog-3',
    title: 'How Your Tech Accessory Tips',
    category: 'Tech Guides',
    summary: 'Pro keyboard mechanical modding: dampeners, lube ratios, and custom switches choice.',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=400&q=80',
    date: 'May 28, 2026',
    readTime: '4 min read',
    content: `A mechanical keyboard\'s signature feel doesn\'t rely purely on plate material. Internal acoustics are greatly dictated by switch lube density and spacer tape selections. Here, our expert peripheral designers break down the "tape mod" procedure. Learn the differences between painter\'s paper tape and double-layer electrical rubber, how to apply Krytox 205g0 inside switch sliders safely, and how gaskets float to eliminate frustrating metal hollow echo.`
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Aafra Tanveer',
    role: 'Lead Architect',
    company: 'NeoSync Systems',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh. Menghong_shop provides the fastest build compile machines I have ever operated.',
    rating: 5,
    verified: true
  },
  {
    id: 'test-2',
    name: 'Athusreg Tech',
    role: 'Senior Kernel Engineer',
    company: 'Chronos Lab',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'The custom OLED screen mod and Gateron switches feel astronomical. Fusion is easily the finest mechanical accessory for writing code on the market.',
    rating: 5,
    verified: true
  },
  {
    id: 'test-3',
    name: 'Carball Tech',
    role: 'Visual Design Lead',
    company: 'Prism Engine',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'The 3K OLED on the Volt Ultrabook achieves perfect color validation. Sleek chassis, silent fans, and incredible 1000 nits brightness display.',
    rating: 5,
    verified: true
  }
];
