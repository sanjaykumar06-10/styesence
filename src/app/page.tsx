import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import PreviewSection from '@/components/PreviewSection';
import FooterCTA from '@/components/FooterCTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <PreviewSection />
      <FooterCTA />
    </main>
  );
}
