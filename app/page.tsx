import { prisma } from '@/lib/prisma';
import { HeroSection } from '@/components/sections/HeroSection';
import { CategoriesSection } from '@/components/sections/CategoriesSection';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Veloura - Premium Gifts for Dubai & UAE | Home',
  description: 'Discover luxury gifts for every occasion in Dubai. Premium flowers, cakes, chocolates, and more with same-day delivery.',
};

async function getFeaturedProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      take: 8,
      orderBy: { createdAt: 'desc' },
    });
    return products;
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <CategoriesSection />

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <FeaturedProducts
          products={featuredProducts}
          title="Featured Collection"
          description="Handpicked premium gifts for every occasion"
        />
      )}

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-luxury-navy text-center mb-12">
            Loved by Dubai
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Fatima Al Mansouri',
                review: 'Best gift service in Dubai! Fast delivery and amazing quality.',
                rating: 5,
              },
              {
                name: 'Ahmed Hassan',
                review: 'Premium products and excellent customer service. Highly recommended!',
                rating: 5,
              },
              {
                name: 'Sara Khan',
                review: 'Perfect for corporate gifting. Professional and reliable.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-luxury-ivory p-6 rounded-lg">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-luxury-gold text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                <p className="font-semibold text-luxury-navy">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-luxury-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Veloura?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Premium Quality', description: 'Curated luxury gifts only' },
              { title: 'Same-Day Delivery', description: 'Fast delivery in Dubai' },
              { title: '24/7 Support', description: 'Always here to help' },
              { title: 'Easy Returns', description: '30-day return policy' },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{'✨'}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
