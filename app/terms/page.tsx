import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Veloura',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-luxury-navy mb-8">Terms & Conditions</h1>

        <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Veloura for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify or copy the materials</li>
              <li>Use materials for any commercial purpose or for any public display</li>
              <li>Attempt to reverse engineer any software contained on the website</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">3. Order Acceptance</h2>
            <p>
              We reserve the right to refuse or cancel any order at any time. All product information, descriptions, and pricing is subject to change without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">4. Payment Terms</h2>
            <p>
              Payment is required before order fulfillment. We accept multiple payment methods including credit cards, PayPal, and cash on delivery (where available).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">5. Returns & Refunds</h2>
            <p>
              We offer a 30-day return policy for unused items in original packaging. Personalized items cannot be returned. For details, please contact our customer service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">6. Limitation of Liability</h2>
            <p>
              In no event shall Veloura or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Veloura.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-luxury-navy mb-4">7. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the United Arab Emirates.
            </p>
          </section>

          <p className="text-sm text-gray-500">Last updated: January 2024</p>
        </div>
      </div>
    </div>
  );
}
