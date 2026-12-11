import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ThankYouPage() {
  useEffect(() => {
    // Count the lead once per real submission (flag set by goToThankYou).
    if (sessionStorage.getItem('leadSubmitted') !== '1') return;
    sessionStorage.removeItem('leadSubmitted');
    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    (w.dataLayer = w.dataLayer || []).push({ event: 'lead_submitted' });
    w.gtag?.('event', 'generate_lead');
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="w-full bg-warm-beige py-24 md:py-36">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="font-heading text-4xl md:text-6xl text-warm-espresso mb-6">Thank you</h1>
          <p className="font-paragraph text-lg text-muted-gray mb-10">
            We've received your details. Our team will call you shortly about Meenakshi Pearl.
          </p>
          <Link to="/" className="font-paragraph text-primary underline underline-offset-4">
            Back to home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
