import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';
import { Globe, FileText, Plane, MessageSquare, Shield, Clock } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Globe,
      title: 'Global Coverage',
      description: 'Visa and travel services for countries worldwide',
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Professional assistance with all documentation',
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Quick turnaround times for your applications',
    },
    {
      icon: MessageSquare,
      title: '24/7 Support',
      description: 'Always here to help with your travel needs',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/world-map-hero.dim_1200x600.jpg"
            alt="World map"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Your Gateway to the World
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Professional visa services and travel arrangements for destinations worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Button size="lg" onClick={() => navigate({ to: '/countries' })}>
              <Globe className="mr-2 h-5 w-5" />
              Explore Services
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: '/booking' })}>
              <Plane className="mr-2 h-5 w-5" />
              Book Travel
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide comprehensive travel and visa services with a commitment to excellence
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Comprehensive Travel Solutions</h2>
              <p className="text-lg text-muted-foreground mb-6">
                From visa applications to complete travel arrangements, we handle every detail of your journey. Our experienced team ensures a smooth and hassle-free experience.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visa Processing</h3>
                    <p className="text-sm text-muted-foreground">Expert assistance with visa applications for all countries</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <Plane className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Travel Booking</h3>
                    <p className="text-sm text-muted-foreground">Complete travel arrangements including flights and accommodations</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                    <MessageSquare className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Consultation Services</h3>
                    <p className="text-sm text-muted-foreground">Personalized guidance for your travel plans</p>
                  </div>
                </li>
              </ul>
              <Button size="lg" onClick={() => navigate({ to: '/service-inquiry' })}>
                Get Started
              </Button>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <img
                src="/assets/generated/happy-travelers.dim_800x600.jpg"
                alt="Happy travelers"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us today to discuss your travel plans and visa requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={() => navigate({ to: '/contact' })}>
              Contact Us
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={() => navigate({ to: '/booking' })}>
              Book Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
