import { Phone, MessageCircle, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactSection() {
  const phoneNumber = '9742911823';
  const whatsappNumber = '9742911823';
  const email = 'kulkarnisvt@gmail.com';

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground">
              Reach out today for your free consultation. I'm here to answer all your questions.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Phone Card */}
            <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Call Me</h3>
                <p className="text-muted-foreground">
                  Prefer to talk? Give me a call and we'll discuss your options.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
                >
                  <a href={`tel:${phoneNumber}`} className="flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" />
                    {phoneNumber}
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* WhatsApp Card */}
            <Card className="border-2 hover:border-[#25D366] transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto">
                  <MessageCircle className="w-8 h-8 text-[#25D366]" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">WhatsApp</h3>
                <p className="text-muted-foreground">
                  Message me anytime. I'll respond as soon as possible.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-xl"
                >
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Hi!%20I'd%20like%20to%20learn%20more%20about%20health%20insurance%20options.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Start Chat
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2">
              <CardContent className="p-6 flex items-center gap-4">
                <Mail className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a
                    href={`mailto:${email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6 flex items-center gap-4">
                <Clock className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Availability</p>
                  <p className="text-muted-foreground">Mon-Fri: 9AM-6PM</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Final CTA */}
          <div className="mt-12 text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-8 border-2 border-primary/20">
            <p className="text-2xl font-bold text-foreground mb-2">
              Don't Wait Until You Need It
            </p>
            <p className="text-lg text-muted-foreground">
              The best time to get health insurance is before you need it. Let's find you the right coverage today.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
