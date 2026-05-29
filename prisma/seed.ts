import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const categories = [
  { name: 'Flowers', description: 'Fresh and beautiful flower arrangements' },
  { name: 'Cakes', description: 'Delicious cakes for all occasions' },
  { name: 'Chocolates', description: 'Premium chocolates and confectionery' },
  { name: 'Luxury Hampers', description: 'Curated luxury gift hampers' },
  { name: 'Perfumes', description: 'Exclusive perfumes and fragrances' },
  { name: 'Personalized Gifts', description: 'Custom personalized gifts' },
  { name: 'Birthday Gifts', description: 'Special gifts for birthdays' },
  { name: 'Anniversary Gifts', description: 'Romantic anniversary gifts' },
  { name: 'Wedding Gifts', description: 'Elegant wedding collection' },
  { name: 'Corporate Gifts', description: 'Professional corporate gifting' },
  { name: 'Eid Gifts', description: 'Special Eid celebration gifts' },
  { name: 'Ramadan Gifts', description: 'Ramadan special collection' },
  { name: 'Luxury Watches', description: 'Premium watch collection' },
  { name: 'Jewelry', description: 'Fine jewelry collection' },
  { name: 'UAE Special Collections', description: 'Dubai and UAE themed gifts' },
];

const products = [
  {
    name: 'Red Roses Premium Bouquet',
    description: 'Beautiful arrangement of 24 premium red roses',
    price: 299,
    sku: 'ROSE-RED-001',
    category: 'Flowers',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/roses.jpg',
  },
  {
    name: 'Chocolate Truffle Deluxe Box',
    description: 'Assorted premium chocolate truffles',
    price: 199,
    sku: 'CHOC-TRUF-001',
    category: 'Chocolates',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/chocolate.jpg',
  },
  {
    name: 'Black Forest Cake Premium',
    description: 'Rich black forest cake for 4-6 people',
    price: 349,
    sku: 'CAKE-BF-001',
    category: 'Cakes',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/cake.jpg',
  },
  {
    name: 'Luxury Gold Hamper',
    description: 'Premium gift hamper with select items',
    price: 799,
    sku: 'HAMP-GOLD-001',
    category: 'Luxury Hampers',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/hamper.jpg',
  },
  {
    name: 'Oud Perfume Exclusive',
    description: 'Luxurious oud fragrance',
    price: 499,
    sku: 'PERF-OUD-001',
    category: 'Perfumes',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/perfume.jpg',
  },
  {
    name: 'Personalized Leather Journal',
    description: 'Custom engraved leather journal',
    price: 249,
    sku: 'PERS-JOU-001',
    category: 'Personalized Gifts',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/journal.jpg',
    isPersonalizable: true,
  },
  {
    name: 'Swiss Chronograph Watch',
    description: 'Premium Swiss made chronograph watch',
    price: 1999,
    sku: 'WATCH-CHR-001',
    category: 'Luxury Watches',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/watch.jpg',
  },
  {
    name: 'Diamond Necklace Pendant',
    description: 'Elegant diamond pendant necklace',
    price: 2499,
    sku: 'JEWL-NECK-001',
    category: 'Jewelry',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/necklace.jpg',
  },
  {
    name: 'Eid Celebration Gift Set',
    description: 'Special Eid collection gift set',
    price: 599,
    sku: 'EID-SET-001',
    category: 'Eid Gifts',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/eid.jpg',
  },
  {
    name: 'Dubai Skyline Art Print',
    description: 'Premium Dubai skyline artwork',
    price: 399,
    sku: 'ART-DUBAI-001',
    category: 'UAE Special Collections',
    image: 'https://res.cloudinary.com/demo/image/fetch/c_scale,w_500/https://example.com/dubai-art.jpg',
  },
];

async function main() {
  console.log('Starting database seed...');

  // Create categories
  console.log('Creating categories...');
  for (const cat of categories) {
    await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.name.toLowerCase().replace(/\s+/g, '-'),
        description: cat.description,
        isActive: true,
      },
    });
  }

  // Create default admin user
  console.log('Creating admin user...');
  const hashedPassword = await bcrypt.hash('Admin@123456', 12);
  await prisma.user.create({
    data: {
      email: 'admin@veloura.ae',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
      isActive: true,
    },
  });

  // Create demo user
  console.log('Creating demo user...');
  const demoHashedPassword = await bcrypt.hash('Demo@123456', 12);
  await prisma.user.create({
    data: {
      email: 'customer@veloura.ae',
      name: 'Demo Customer',
      password: demoHashedPassword,
      emailVerified: new Date(),
      phone: '+971501234567',
      addresses: {
        create: {
          title: 'Home',
          firstName: 'Demo',
          lastName: 'Customer',
          phone: '+971501234567',
          email: 'customer@veloura.ae',
          streetAddress: 'Sheikh Zayed Road',
          city: 'Dubai',
          emirate: 'Dubai',
          isDefault: true,
        },
      },
    },
  });

  // Create products
  console.log('Creating products...');
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const category = await prisma.category.findUnique({
      where: { name: product.category },
    });

    if (category) {
      await prisma.product.create({
        data: {
          name: product.name,
          slug: product.name.toLowerCase().replace(/\s+/g, '-') + '-' + i,
          description: product.description,
          price: product.price,
          sku: product.sku,
          categoryId: category.id,
          image: product.image,
          quantity: 50,
          isActive: true,
          isFeatured: i < 5,
          metaTitle: product.name,
          metaDescription: product.description,
          isPersonalizable: product.isPersonalizable || false,
        },
      });
    }
  }

  // Create sample reviews
  console.log('Creating sample reviews...');
  const products_list = await prisma.product.findMany({ take: 5 });
  const user = await prisma.user.findUnique({ where: { email: 'customer@veloura.ae' } });

  if (user) {
    for (const product of products_list) {
      await prisma.review.create({
        data: {
          productId: product.id,
          userId: user.id,
          rating: Math.floor(Math.random() * 2) + 4,
          title: 'Great product!',
          comment: 'Excellent quality and fast delivery to Dubai.',
          isVerified: true,
          status: 'APPROVED',
        },
      });
    }
  }

  // Create sample FAQs
  console.log('Creating FAQs...');
  await prisma.fAQ.create({
    data: {
      question: 'Do you deliver in Dubai?',
      answer: 'Yes, we deliver throughout Dubai and UAE. Standard delivery takes 1-2 business days.',
      category: 'Delivery',
      isActive: true,
    },
  });

  await prisma.fAQ.create({
    data: {
      question: 'Can I personalize my gift?',
      answer: 'Yes! Many items can be personalized. Look for the "Personalize" option on product pages.',
      category: 'Customization',
      isActive: true,
    },
  });

  // Create sample newsletter subscription
  console.log('Creating newsletter subscriptions...');
  await prisma.newsletter.create({
    data: {
      email: 'subscriber@example.com',
      name: 'Sample Subscriber',
      isSubscribed: true,
    },
  });

  console.log('Database seed completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
