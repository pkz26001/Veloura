import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Veloura - Premium Gift Platform',
  description: 'Learn about Veloura, the leading luxury gift eCommerce platform in Dubai.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-luxury-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-luxury-navy mb-4">About Veloura</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Redefining luxury gifting in Dubai and the UAE with premium products, exceptional service, and unforgettable experiences.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-luxury-navy mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To make luxury gifting accessible, convenient, and memorable for everyone in Dubai and UAE. We believe every gift tells a story and deserves to be special.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-luxury-navy mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To become the most trusted and beloved luxury gift platform in the Middle East, known for exceptional quality, innovation, and customer delight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-luxury-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-luxury-navy mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Quality', description: 'Premium products & exceptional service' },
              { title: 'Innovation', description: 'Cutting-edge technology & design' },
              { title: 'Reliability', description: 'On-time delivery & commitment to excellence' },
              { title: 'Passion', description: 'Love for creating memorable moments' },
            ].map((value, i) => (
              <div key={i} className="bg-white p-6 rounded-lg text-center">
                <h3 className="text-xl font-bold text-luxury-navy mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-luxury-navy mb-12 text-center">Our Team</h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            A passionate team of designers, developers, and gift experts dedicated to creating the best gifting experience in Dubai.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-luxury-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-300 mb-8">Have questions? We'd love to hear from you.</p>
          <a
            href="mailto:support@veloura.ae"
            className="inline-block px-8 py-3 bg-luxury-gold text-white rounded-lg font-semibold hover:shadow-luxury-lg transition"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
