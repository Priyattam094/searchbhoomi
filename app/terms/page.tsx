import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | SearchBhoomi.in",
  description: "Terms and conditions for using the SearchBhoomi.in real estate platform.",
};

export default function TermsPage() {
  return (
    <div className="bg-background min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-border shadow-sm">
        <h1 className="text-3xl md:text-4xl font-black text-foreground mb-6">Terms of Service</h1>
        <p className="text-muted mb-10 pb-6 border-b border-border">Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>

        <div className="prose prose-slate max-w-none text-muted leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using SearchBhoomi.in ("Platform", "we", "us", or "our"), you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">2. Description of Service</h2>
            <p>
              SearchBhoomi is a real estate platform connecting buyers, sellers, and renters. We do not act as a real estate agent for you or any other user. We simply provide a platform for users to communicate and transact.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">3. User Conduct</h2>
            <p>You agree to use our platform only for lawful purposes. You agree not to take any action that might compromise the security of the site, render the site inaccessible to others or otherwise cause damage to the site or the Content.</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>You must provide accurate and complete information when listing a property.</li>
              <li>Fake listings or misleading pricing is strictly prohibited and will result in a ban.</li>
              <li>You must not use the platform for any illegal activities or to spam other users.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">4. Content Ownership</h2>
            <p>
              When you upload content (images, descriptions) to our platform, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display such content in connection with the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">5. Limitation of Liability</h2>
            <p>
              SearchBhoomi acts only as a facilitator for real estate transactions. We are not liable for any damages resulting from your use of the platform, the accuracy of listings, or any transaction that occurs off-platform.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex justify-between items-center text-sm">
          <Link href="/" className="text-primary font-bold hover:underline">← Back to Home</Link>
          <Link href="/privacy-policy" className="text-muted hover:text-foreground transition-colors">Read Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
