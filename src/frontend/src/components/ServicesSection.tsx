import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ServicesSection() {
  const services = [
    'Free personalized consultation—no strings attached',
    'Compare plans from multiple providers to find your best match',
    'Explain all the confusing terms in plain English',
    'Help you understand what is covered and what is not',
    'Guide you through the entire enrollment process',
    'Answer all your questions, no matter how basic',
    'Ongoing support even after you are enrolled',
    'Find plans that fit your budget and healthcare needs'
  ];

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Intro Text */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Your personal insurance guide Datta Kulkarni
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  I specialize in helping people who have never had health insurance before. My goal is simple: make the process easy, clear, and stress-free for you.
                </p>
              </div>
            </div>

            {/* Right: Services List */}
            <div>
              <Card className="border-2 border-primary/20 shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-foreground mb-8">
                    How I Help You
                  </h3>
                  <ul className="space-y-4">
                    {services.map((service, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                        <span className="text-lg text-foreground">{service}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
