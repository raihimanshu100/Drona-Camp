import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        {/* Centered Company Info */}
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-nature rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">DC</span>
            </div>
            <span className="text-2xl font-bold text-white">DRONA CAMP</span>
          </div>

          <p className="text-background/80 mb-6 leading-relaxed">
            Your premier destination for outdoor adventures, sports activities,
            and memorable events. Creating unforgettable experiences in nature's
            embrace.
          </p>

          <div className="space-y-3 text-sm flex flex-col items-center">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-3 text-accent" />
              <span>Drona Camp, Gurgaon, Haryana</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-3 text-accent" />
              <span>+91 995332 2122</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-3 text-accent" />
              <span>info@dronacamp.com</span>
            </div>
          </div>
        </div>

        {/* Sub-Footer */}
        <div className="border-t border-background/20 mt-12 pt-8">
          <div className="flex flex-col items-center text-center">
            {/* 🔒 Social Links (hidden for now) */}
            {/* 
            <div className="flex items-center space-x-6 mb-4">
              <span className="text-background/80 text-sm">Follow us:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-background/80 group-hover:text-white" />
                </a>
              ))}
            </div>
            */}

            <div>
              <p className="text-background/80 text-sm">
                © {currentYear} DRONA CAMP. All rights reserved.
              </p>
              <p className="text-background/60 text-xs mt-1">
                Developed by S&H Solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
