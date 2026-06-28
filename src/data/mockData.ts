export interface Seller {
  id: string;
  slug: string;
  businessName: string;
  ownerName: string;
  category: string;
  logo: string;
  banner: string;
  verified: boolean;
  trustScore: number;
  instagram: string;
  whatsapp: string;
  website: string;
  phone: string;
  email: string;
  location: string;
  about: string;
  businessSince: string;
  responseRate: number;
  responseTime: string;
  completedOrders: number;
  averageRating: number;
  totalReviews: number;
  totalComplaints: number;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  products: Product[];
  reviews: Review[];
  policies: {
    returnPolicy: string;
    shippingPolicy: string;
  };
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface Review {
  id: string;
  buyerName: string;
  buyerAvatar: string;
  rating: number;
  text: string;
  productPurchased: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface ScamReport {
  sellerName: string;
  instagramUsername: string;
  whatsappNumber: string;
  transactionAmount: string;
  description: string;
  screenshots: File[];
}

export const sellers: Seller[] = [
  {
    id: '1',
    slug: 'velco',
    businessName: 'Velco Fashion',
    ownerName: 'Arjun Mehta',
    category: 'Fashion & Clothing',
    logo: '',
    banner: '',
    verified: true,
    trustScore: 94,
    instagram: '@velco.fashion',
    whatsapp: '+91 98765 43210',
    website: 'www.velcofashion.com',
    phone: '+91 98765 43210',
    email: 'hello@velcofashion.com',
    location: 'Mumbai, Maharashtra',
    about: 'Premium streetwear brand offering exclusive designs. We believe in quality craftsmanship and sustainable fashion. Every piece is designed with care and attention to detail. Our collection features limited edition drops that combine contemporary aesthetics with traditional Indian textile techniques.',
    businessSince: '2021',
    responseRate: 98,
    responseTime: 'Under 1 hour',
    completedOrders: 2847,
    averageRating: 4.8,
    totalReviews: 342,
    totalComplaints: 2,
    verificationStatus: 'verified',
    products: [
      { id: 'p1', name: 'Oversized Graphic Tee', price: 1299, image: '', category: 'T-Shirts' },
      { id: 'p2', name: 'Cargo Joggers', price: 1899, image: '', category: 'Bottoms' },
      { id: 'p3', name: 'Hoodie - Midnight', price: 2499, image: '', category: 'Hoodies' },
      { id: 'p4', name: 'Cap - Classic', price: 799, image: '', category: 'Accessories' },
      { id: 'p5', name: 'Sneakers - Urban', price: 3499, image: '', category: 'Footwear' },
      { id: 'p6', name: 'Backpack - Street', price: 1999, image: '', category: 'Accessories' },
    ],
    reviews: [
      { id: 'r1', buyerName: 'Priya S.', buyerAvatar: '', rating: 5, text: 'Amazing quality! The fabric is super soft and the print quality is excellent. Delivered in 3 days to Bangalore. Will definitely order again.', productPurchased: 'Oversized Graphic Tee', date: '2025-12-15', helpful: 24, verified: true },
      { id: 'r2', buyerName: 'Rahul K.', buyerAvatar: '', rating: 5, text: 'Best streetwear brand I have found on Instagram. The cargo joggers fit perfectly. Customer service was very responsive on WhatsApp.', productPurchased: 'Cargo Joggers', date: '2025-12-10', helpful: 18, verified: true },
      { id: 'r3', buyerName: 'Sneha M.', buyerAvatar: '', rating: 4, text: 'Good quality hoodie but took a week to deliver. The color was slightly different from Instagram photos. Otherwise happy with the purchase.', productPurchased: 'Hoodie - Midnight', date: '2025-11-28', helpful: 12, verified: true },
      { id: 'r4', buyerName: 'Amit T.', buyerAvatar: '', rating: 5, text: 'Ordered for the third time. Never disappoints! The cap quality is premium. Packaging was also very nice.', productPurchased: 'Cap - Classic', date: '2025-11-20', helpful: 8, verified: true },
    ],
    policies: {
      returnPolicy: '7-day easy returns on all products. Items must be unused with tags attached. Refund processed within 5-7 business days.',
      shippingPolicy: 'Free shipping on orders above ₹999. Standard delivery in 3-5 business days. Express delivery available at ₹99 extra.',
    },
  },
  {
    id: '2',
    slug: 'craftbyniti',
    businessName: 'Craft by Niti',
    ownerName: 'Niti Sharma',
    category: 'Handmade & Crafts',
    logo: '',
    banner: '',
    verified: true,
    trustScore: 87,
    instagram: '@craftbyniti',
    whatsapp: '+91 87654 32109',
    website: '',
    phone: '+91 87654 32109',
    email: 'niti@craftbyniti.com',
    location: 'Jaipur, Rajasthan',
    about: 'Handcrafted jewelry and accessories made with love. Each piece tells a story of Indian artisanship. We work with local artisans to bring you unique designs that blend tradition with modernity.',
    businessSince: '2022',
    responseRate: 95,
    responseTime: 'Under 2 hours',
    completedOrders: 1234,
    averageRating: 4.6,
    totalReviews: 189,
    totalComplaints: 5,
    verificationStatus: 'verified',
    products: [
      { id: 'p7', name: 'Silver Jhumkas', price: 1599, image: '', category: 'Earrings' },
      { id: 'p8', name: 'Beaded Necklace', price: 899, image: '', category: 'Necklaces' },
      { id: 'p9', name: 'Brass Cuff', price: 1199, image: '', category: 'Bracelets' },
      { id: 'p10', name: 'Kundan Set', price: 2999, image: '', category: 'Sets' },
    ],
    reviews: [
      { id: 'r5', buyerName: 'Meera J.', buyerAvatar: '', rating: 5, text: 'The jhumkas are absolutely stunning! Such intricate work. Received them well-packaged in a beautiful box.', productPurchased: 'Silver Jhumkas', date: '2025-12-12', helpful: 15, verified: true },
      { id: 'r6', buyerName: 'Kavita R.', buyerAvatar: '', rating: 4, text: 'Beautiful necklace but slightly smaller than expected. Quality is great though. Would recommend checking measurements.', productPurchased: 'Beaded Necklace', date: '2025-12-01', helpful: 9, verified: true },
    ],
    policies: {
      returnPolicy: '5-day return policy. Handmade items are non-refundable but can be exchanged for store credit.',
      shippingPolicy: 'Ships within 2-3 days. All India delivery via India Post and BlueDart.',
    },
  },
  {
    id: '3',
    slug: 'techgadgetshub',
    businessName: 'Tech Gadgets Hub',
    ownerName: 'Vikram Patel',
    category: 'Electronics & Gadgets',
    logo: '',
    banner: '',
    verified: true,
    trustScore: 76,
    instagram: '@techgadgetshub',
    whatsapp: '+91 76543 21098',
    website: 'www.techgadgetshub.in',
    phone: '+91 76543 21098',
    email: 'support@techgadgetshub.in',
    location: 'Delhi, NCR',
    about: 'Your one-stop destination for the latest tech gadgets, accessories, and smart home products at the best prices. We source directly from manufacturers to offer you genuine products.',
    businessSince: '2020',
    responseRate: 92,
    responseTime: 'Under 30 mins',
    completedOrders: 5623,
    averageRating: 4.3,
    totalReviews: 567,
    totalComplaints: 15,
    verificationStatus: 'verified',
    products: [
      { id: 'p11', name: 'TWS Earbuds Pro', price: 2499, image: '', category: 'Audio' },
      { id: 'p12', name: 'Smart Watch Ultra', price: 4999, image: '', category: 'Wearables' },
      { id: 'p13', name: 'Phone Case Premium', price: 599, image: '', category: 'Cases' },
    ],
    reviews: [
      { id: 'r7', buyerName: 'Arjun D.', buyerAvatar: '', rating: 4, text: 'Earbuds are good for the price. Battery life could be better but sound quality is impressive.', productPurchased: 'TWS Earbuds Pro', date: '2025-12-08', helpful: 22, verified: true },
    ],
    policies: {
      returnPolicy: '7-day replacement guarantee on defective products. No return on accessories.',
      shippingPolicy: 'Same-day dispatch for orders before 2 PM. Free delivery across India.',
    },
  },
  {
    id: '4',
    slug: 'skincarebysarah',
    businessName: 'Skincare by Sarah',
    ownerName: 'Sarah Ahmed',
    category: 'Beauty & Skincare',
    logo: '',
    banner: '',
    verified: false,
    trustScore: 45,
    instagram: '@skincarebysarah',
    whatsapp: '+91 65432 10987',
    website: '',
    phone: '+91 65432 10987',
    email: 'sarah@skincare.com',
    location: 'Hyderabad, Telangana',
    about: 'Natural and organic skincare products. All products are handmade with carefully selected ingredients.',
    businessSince: '2024',
    responseRate: 70,
    responseTime: 'Under 6 hours',
    completedOrders: 89,
    averageRating: 3.2,
    totalReviews: 23,
    totalComplaints: 8,
    verificationStatus: 'pending',
    products: [
      { id: 'p14', name: 'Face Serum', price: 899, image: '', category: 'Serums' },
      { id: 'p15', name: 'Moisturizer', price: 699, image: '', category: 'Moisturizers' },
    ],
    reviews: [
      { id: 'r8', buyerName: 'Lisa P.', buyerAvatar: '', rating: 3, text: 'Product was okay. Took too long to deliver. Packaging could be better.', productPurchased: 'Face Serum', date: '2025-11-15', helpful: 5, verified: true },
    ],
    policies: {
      returnPolicy: 'No returns on skincare products due to hygiene reasons.',
      shippingPolicy: 'Ships within 5-7 business days.',
    },
  },
];

export const categories = [
  'Fashion & Clothing',
  'Handmade & Crafts',
  'Electronics & Gadgets',
  'Beauty & Skincare',
  'Home & Living',
  'Food & Beverages',
  'Art & Collectibles',
  'Books & Stationery',
  'Sports & Fitness',
  'Jewelry & Accessories',
];

export const faqs = [
  {
    question: 'What is SellSure?',
    answer: 'SellSure is India\'s first trust verification platform for Instagram and WhatsApp sellers. We verify sellers so buyers can shop with confidence on social media.',
  },
  {
    question: 'How does verification work?',
    answer: 'Sellers submit their identity documents, business details, and social media profiles. Our team verifies each detail and assigns a Trust Score based on multiple parameters.',
  },
  {
    question: 'Is SellSure free for buyers?',
    answer: 'Yes! Searching and verifying sellers is completely free for buyers. You can also leave reviews and report suspicious sellers at no cost.',
  },
  {
    question: 'How is the Trust Score calculated?',
    answer: 'The Trust Score (0-100) is calculated based on identity verification, business documentation, customer reviews, response rate, complaint history, and time in business.',
  },
  {
    question: 'Can I report a scam seller?',
    answer: 'Absolutely. Use our Report Scam feature to submit details about fraudulent sellers. We investigate every report and take action within 48 hours.',
  },
  {
    question: 'How do I get my business verified?',
    answer: 'Register as a seller, submit your documents, and our team will review your application within 24-48 hours. Once approved, you\'ll receive your verified badge and trust profile.',
  },
];

export const stats = [
  { label: 'Verified Sellers', value: '12,500+' },
  { label: 'Buyers Protected', value: '2.5L+' },
  { label: 'Scams Prevented', value: '₹15Cr+' },
  { label: 'Trust Score Checks', value: '50L+' },
];
