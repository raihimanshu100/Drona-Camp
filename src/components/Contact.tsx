import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91 995332 2122'],
      color: 'primary'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@dronacamp.com'],
      color: 'secondary'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: ['Drona Camp, Gurgaon, Haryana'],
      color: 'accent',
      link: 'https://www.google.com/maps/place/Drona+camp/@28.3463497,77.0282811,17z'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon - Sun: 6:00 AM - 10:00 PM', '24/7 Emergency Support'],
      color: 'primary'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data Submitted:", data);
    // 👉 You can connect backend / Google Sheets / API here later
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center bg-accent/10 rounded-full px-4 py-2 mb-4">
            <MessageSquare className="w-4 h-4 text-accent mr-2" />
            <span className="text-sm font-medium text-accent">Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Plan Your
            <span className="block text-gradient">Perfect Adventure?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Contact us today to book your sports activity, night stay, trekking adventure, 
            or event venue. We're here to make your experience unforgettable.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <Card 
                  key={info.title} 
                  className={`card-hover border-0 bg-card shadow-card fade-in`} 
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`w-12 h-12 rounded-full bg-${info.color}/10 flex items-center justify-center mx-auto mb-3`}>
                      <info.icon className={`w-6 h-6 text-${info.color}`} />
                    </div>
                    <CardTitle className="text-lg">{info.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    {info.details.map((detail, idx) => {
                      let href = null;

                      if (info.title === "Phone") {
                        href = `tel:${detail}`;
                      } else if (info.title === "Email") {
                        href = `mailto:${detail}`;
                      } else if (info.title === "Location" && info.link) {
                        href = info.link;
                      }

                      return (
                        <p key={idx} className="text-sm text-muted-foreground mb-1">
                          {href ? (
                            <a 
                              href={href} 
                              className="text-primary hover:underline"
                              target={info.title === "Location" ? "_blank" : "_self"}
                              rel="noopener noreferrer"
                            >
                              {detail}
                            </a>
                          ) : (
                            detail
                          )}
                        </p>
                      );
                    })}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Google Maps Card */}
            <Card className="card-hover shadow-card">
              <CardContent className="p-0">
                <a 
                  href="https://www.google.com/maps/place/Drona+camp/@28.3463497,77.0282811,17z" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <div className="h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center cursor-pointer">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm font-medium">View on Google Maps</p>
                      <p className="text-xs opacity-75">Drona Camp, Gurgaon</p>
                    </div>
                  </div>
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="card-hover shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Send us a message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">First Name</label>
                    <Input name="firstName" className="border-border/50 focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Last Name</label>
                    <Input name="lastName" className="border-border/50 focus:border-primary" />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Email</label>
                  <Input type="email" name="email" className="border-border/50 focus:border-primary" />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Phone</label>
                  <Input type="tel" name="phone" className="border-border/50 focus:border-primary" />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Service Interested In</label>
                  <select name="service" className="w-full px-3 py-2 border border-border/50 rounded-md focus:border-primary focus:outline-none">
                    <option value="">Select a service</option>
                    <option value="sports">Sports Activities</option>
                    <option value="stays">Night Stay Huts</option>
                    <option value="trekking">Trekking Adventures</option>
                    <option value="events">Event Venues</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Message</label>
                  <Textarea 
                    name="message"
                    className="min-h-[120px] border-border/50 focus:border-primary"
                  />
                </div>
                
                <Button type="submit" className="w-full btn-hero text-lg py-3">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
