import { Metadata } from "next";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | SearchBhoomi.in",
  description: "Get in touch with the SearchBhoomi team for any questions regarding properties, selling, or our platform.",
};

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4">Get in Touch</h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">Whether you're looking for your dream home, or need help managing your listings, our team is here to help.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-foreground mb-2">Call Us</h3>
              <p className="text-muted mb-4 text-sm">Mon-Fri from 9am to 6pm IST.</p>
              <a href="tel:+9118001234567" className="text-lg font-bold text-primary hover:underline">+91 1800 123 4567</a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-foreground mb-2">Email Us</h3>
              <p className="text-muted mb-4 text-sm">We'll respond within 24 hours.</p>
              <a href="mailto:support@searchbhoomi.in" className="text-lg font-bold text-primary hover:underline">support@searchbhoomi.in</a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl text-foreground mb-2">Visit Us</h3>
              <p className="text-muted text-sm leading-relaxed">
                SearchBhoomi Headquarters<br/>
                Level 5, Tech Park<br/>
                Outer Ring Road<br/>
                Bangalore, Karnataka 560103
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-3xl border border-border shadow-sm">
              <h2 className="text-2xl font-bold text-foreground mb-8">Send us a message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">First Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Last Name</label>
                    <input type="text" className="w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
                  <input type="email" className="w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="you@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                  <select className="w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-medium">
                    <option>General Inquiry</option>
                    <option>Property Listing Issue</option>
                    <option>Feedback & Suggestions</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" placeholder="How can we help you?"></textarea>
                </div>

                <button type="button" className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-all flex items-center gap-2 shadow-sm">
                  Send Message <Send className="w-4 h-4 ml-1" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
