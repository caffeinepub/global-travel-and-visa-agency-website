import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitBookingRequest } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { Loader2, Plane, Calendar, Users } from 'lucide-react';

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    destination: '',
    travelDates: '',
    travelers: '',
    notes: '',
  });

  const submitBooking = useSubmitBookingRequest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.destination || !formData.travelDates || !formData.travelers) {
      toast.error('Please fill in all required fields');
      return;
    }

    const travelersNum = parseInt(formData.travelers);
    if (isNaN(travelersNum) || travelersNum < 1) {
      toast.error('Please enter a valid number of travelers');
      return;
    }

    try {
      await submitBooking.mutateAsync({
        name: formData.name,
        destination: formData.destination,
        travelDates: formData.travelDates,
        travelers: BigInt(travelersNum),
        notes: formData.notes,
      });
      toast.success('Booking request submitted successfully! We will contact you soon.');
      setFormData({
        name: '',
        destination: '',
        travelDates: '',
        travelers: '',
        notes: '',
      });
    } catch (error) {
      toast.error('Failed to submit booking request. Please try again.');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="relative py-20 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Your Travel</h1>
            <p className="text-lg text-muted-foreground">
              Submit your travel booking request and let us handle all the arrangements
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12">
        <div className="container max-w-3xl">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Booking Request Form</CardTitle>
                  <CardDescription>Provide your travel details and we'll create a customized package for you</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination *</Label>
                      <Input
                        id="destination"
                        placeholder="e.g., Paris, France"
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="travelDates">Travel Dates *</Label>
                        <Input
                          id="travelDates"
                          placeholder="e.g., Jan 15 - Jan 25, 2025"
                          value={formData.travelDates}
                          onChange={(e) => setFormData({ ...formData, travelDates: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="travelers">Number of Travelers *</Label>
                        <Input
                          id="travelers"
                          type="number"
                          min="1"
                          placeholder="2"
                          value={formData.travelers}
                          onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Additional Notes</Label>
                      <Textarea
                        id="notes"
                        placeholder="Any special requirements, preferences, or questions..."
                        rows={6}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full" disabled={submitBooking.isPending}>
                      {submitBooking.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Plane className="mr-2 h-4 w-4" />
                          Submit Booking Request
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-2">
                    <Plane className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>What's Included</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Flexible Planning</h4>
                      <p>We'll work with your schedule and preferences</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Group Bookings</h4>
                      <p>Special rates for groups and families</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Plane className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Complete Package</h4>
                      <p>Flights, hotels, and activities arranged</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="relative h-[200px] rounded-lg overflow-hidden">
                <img
                  src="/assets/generated/global-connections.dim_400x400.jpg"
                  alt="Global connections"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
