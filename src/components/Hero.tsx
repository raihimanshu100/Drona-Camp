import React from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-ground.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto fade-in">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-accent mr-2" />
            <span className="text-sm font-medium">
              Premium Outdoor Experience
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            One Destination
            <span className="block text-gradient bg-gradient-to-r from-accent-light to-white bg-clip-text text-transparent">
              Every Occasion
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Tikli’s Most Versatile Resort – Perfect for Family Celebrations,
            Corporate Events, Adventure Getaways & Peaceful Retreats
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-8 mb-10 text-sm">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent rounded-full mr-2" />
              Sports Activities
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent rounded-full mr-2" />
              Night Stay Huts
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent rounded-full mr-2" />
              Adventure Park
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-accent rounded-full mr-2" />
              Event Venues
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* ✅ Explore Services (green gradient) */}
            <Button asChild size="lg" className="btn-hero text-lg px-8 py-4">
              <a href="#services">
                Explore Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>

            {/* ✅ View Location (white background, black text) */}
            <Button
              asChild
              size="lg"
              className="bg-white text-black hover:bg-white text-lg px-8 py-4"
            >
              <a
                href="https://www.google.com/maps/place/Drona+camp/@28.3463497,77.0282811,17z/data=!3m1!4b1!4m6!3m5!1s0x390d2343fa9f2d99:0x3b298a5199bd7a82!8m2!3d28.3463497!4d77.0282811!16s%2Fg%2F11d_2clpg1?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="w-5 h-5 mr-2" />
                View Location
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
