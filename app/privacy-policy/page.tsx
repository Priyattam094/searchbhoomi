import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | SearchBhoomi.in",
  description: "Privacy policy and data handling guidelines for SearchBhoomi.in users.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-border shadow-sm">
        <h1 className="text-3xl md:text-4xl font-black text-foreground mb-6">Privacy Policy</h1>
        <p className="text-muted mb-10 pb-6 border-b border-border">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>

        <div className="prose prose-slate max-w-none text-muted leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">1. Introduction</h2>
            <p>
              Welcome to SearchBhoomi.in. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">2. The Data We Collect</h2>
            <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong>Contact Data</strong> includes email address and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version.</li>
              <li><strong>Profile Data</strong> includes your username and password, properties you have listed, properties you have saved.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">3. How We Use Your Data</h2>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., listing a property).</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal obligation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">4. Data Security</h2>
            <p>
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. We use Firebase Authentication for secure user management.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-4">5. Contact Details</h2>
            <p>
              If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:privacy@searchbhoomi.in" className="text-primary hover:underline font-medium">privacy@searchbhoomi.in</a>.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex justify-between items-center text-sm">
          <Link href="/" className="text-primary font-bold hover:underline">← Back to Home</Link>
          <Link href="/terms" className="text-muted hover:text-foreground transition-colors">Read Terms of Service</Link>
        </div>
      </div>
    </div>
  );
}
