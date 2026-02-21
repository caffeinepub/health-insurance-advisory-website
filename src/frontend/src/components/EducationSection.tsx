import { Shield, Heart, Users, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function EducationSection() {
  const concepts = [
    {
      icon: Shield,
      title: 'What is Health Insurance?',
      description: 'Think of it as a safety net. You pay a small amount each month, and if you get sick or injured, your insurance helps cover the big medical bills. It protects you from unexpected healthcare costs.'
    },
    {
      icon: Heart,
      title: 'Why Do You Need It?',
      description: 'Medical care can be very expensive. A single hospital visit could cost thousands. Health insurance makes sure you can get the care you need without worrying about going broke.'
    },
    {
      icon: Users,
      title: 'Who Can Get It?',
      description: 'Everyone! Whether you are young, old, healthy, or have existing conditions—there is a plan for you. I help match you with coverage that fits your unique situation and budget.'
    },
    {
      icon: FileText,
      title: 'How Does It Work?',
      description: 'You choose a plan, pay monthly, and when you need care, your insurance pays most of the cost. I will explain deductibles, copays, and networks in plain English—no confusing terms.'
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Health Insurance 101
          </h2>
          <p className="text-xl text-muted-foreground">
            Never dealt with health insurance before? No problem. Here is everything you need to know in simple terms.
          </p>
        </div>

        {/* Concept Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {concepts.map((concept, index) => {
            const Icon = concept.icon;
            return (
              <Card
                key={index}
                className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-xl bg-card"
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{concept.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {concept.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-accent/10 border-2 border-accent/30 rounded-3xl px-8 py-6">
            <p className="text-lg md:text-xl text-foreground font-medium">
              Still have questions? That is what I am here for!{' '}
              <span className="text-primary font-bold">Let us talk.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
