import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Veloura',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-luxury-navy mb-8">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">1. Information We Collect</h2>
            <p>
              We collect information you provide directly, such as when you create an account, make a purchase, or contact us. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal information (name, email, phone number)</li>
              <li>Delivery address information</li>
              <li>Payment information</li>
              <li>Communication preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Process and deliver your orders</li>
              <li>Send order confirmations and updates</li>
              <li>Respond to your inquiries</li>
              <li>Improve our products and services</li>
              <li>Send promotional emails (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">3. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information. All payment information is encrypted and processed securely through PCI-compliant payment gateways.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">4. Cookies</h2>
            <p>
              Our website uses cookies to enhance your experience, analyze site usage, and personalize content. You can control cookie settings in your browser.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access your personal data</li>
              <li>Request corrections to your information</li>
              <li>Opt-out of marketing communications</li>
              <li>Request deletion of your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">6. Contact Us</h2>
            <p>
              For privacy concerns, contact us at privacy@veloura.ae
            </p>
          </section>

          <p className="text-sm text-gray-500">Last updated: January 2024</p>
        </div>
      </div>
    </div>
  );
}
