import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const phoneNumber = '9742911823';
  const whatsappNumber = '919742911823'; // WhatsApp format with country code

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-accent/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            Health Insurance Made{' '}
            <span className="text-accent-foreground bg-accent/20 px-4 py-2 rounded-2xl inline-block">
              Simple
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
            No confusing jargon. No hidden terms. Just clear, honest guidance to help you find the perfect health insurance coverage.
          </p>

          {/* Value Proposition */}
          <div className="bg-card/10 backdrop-blur-sm border-2 border-primary-foreground/20 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-primary-foreground font-medium">
              Whether you're getting insurance for the first time or switching plans, I'll guide you every step of the way—completely free consultation.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-2xl shadow-2xl hover:shadow-accent/50 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <a href={`tel:${phoneNumber}`} className="flex items-center gap-3">
                <Phone className="w-6 h-6" />
                Call Now: {phoneNumber}
              </a>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white border-0 text-lg px-8 py-6 rounded-2xl shadow-2xl hover:shadow-[#25D366]/50 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi!%20I'd%20like%20to%20learn%20more%20about%20health%20insurance%20options.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Me
              </a>
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="pt-8">
            <p className="text-primary-foreground/80 text-sm md:text-base">
              ✓ Free Consultation • ✓ No Obligation • ✓ Expert Guidance
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
