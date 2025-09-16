import React from 'react';
import { 
  Trophy, 
  Home, 
  Mountain, 
  Calendar,
  Users,
  Clock,
  MapPin,
  Star
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: Trophy,
      title: 'Sports Activities',
      description: 'Professional cricket and football grounds with premium facilities for matches, tournaments, and training sessions.',
      features: ['Cricket Ground', 'Football Field', 'Coaching Available'],
      color: 'primary'
    },
    {
      icon: Home,
      title: 'Night Stay Huts',
      description: 'Cozy, well-equipped huts offering a peaceful retreat under the stars with modern amenities.',
      features: ['Comfortable Beds', 'Campfire Area', 'Nature Views'],
      color: 'accent'
    },
    {
      icon: Mountain,
      title: 'Trekking Adventures',
      description: 'Guided trekking experiences through scenic trails with safety equipment and expert guides.',
      features: ['Guided Tours', 'Multiple Routes', 'Photography Spots'],
      color: 'secondary'
    },
    {
      icon: Calendar,
      title: 'Event Venues',
      description: 'Perfect settings for weddings, birthdays, corporate events, and special celebrations.',
      features: ['Wedding Ceremonies', 'Birthday Parties', 'Corporate Events'],
      color: 'primary'
    }
  ];

  const stats = [
    { icon: Users, value: '5000+', label: 'Happy Customers' },
    { icon: Star, value: '4.9', label: 'Rating' },
    { icon: Calendar, value: '750+', label: 'Events Hosted' },
    { icon: Clock, value: '24/7', label: 'Support' }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center bg-primary/10 rounded-full px-4 py-2 mb-4">
            <MapPin className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium text-primary">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need for the
            <span className="block text-gradient">Perfect Outdoor Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From sports and adventure to relaxation and celebration, we provide comprehensive 
            outdoor services tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={service.title} className={`card-hover border-0 bg-card shadow-card fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 rounded-full bg-${service.color}/10 flex items-center justify-center mx-auto mb-4`}>
                  <service.icon className={`w-8 h-8 text-${service.color}`} />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full btn-hero">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;