import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { useGetCountriesAndServices } from '@/hooks/useQueries';
import { Loader2, Globe } from 'lucide-react';

export default function CountriesServicesPage() {
  const navigate = useNavigate();
  const { data: countries, isLoading } = useGetCountriesAndServices();

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="relative py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Countries & Services</h1>
            <p className="text-lg text-muted-foreground">
              Explore our comprehensive visa and travel services available for destinations worldwide
            </p>
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-12">
        <div className="container">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : countries && countries.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {countries.map((country, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Globe className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle>{country.country}</CardTitle>
                    </div>
                    <CardDescription>Available services for {country.country}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {country.services.map((service, idx) => (
                        <Badge key={idx} variant="secondary">
                          {service}
                        </Badge>
                      ))}
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => navigate({ to: '/service-inquiry' })}
                    >
                      Inquire Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle>No Services Available Yet</CardTitle>
                <CardDescription>
                  We're currently updating our services list. Please check back soon or contact us directly for information about specific countries.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => navigate({ to: '/contact' })}>
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Don't See Your Destination?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We offer services for many more countries. Contact us to discuss your specific travel needs.
          </p>
          <Button size="lg" onClick={() => navigate({ to: '/contact' })}>
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  );
}
