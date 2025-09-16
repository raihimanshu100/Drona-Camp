import React from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Header */}
      <Navigation />

      {/* Page Content */}
      <main className="flex-1 bg-gradient-to-br from-green-600 via-teal-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-6 lg:px-16">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-white">
  About <span className="underline decoration-2 underline-offset-4">DronaCamp</span>
</h1>



          <p className="text-lg text-center max-w-3xl mx-auto mb-16 opacity-90 leading-relaxed">
            Nestled in Tikli, Haryana, FieldGrounds is your ultimate destination
            for sports, celebrations, and adventure. Spread across acres of land
            with the scenic Aravali backdrop, we combine rustic charm with modern
            facilities — making every moment unforgettable.
          </p>

          {/* Facilities */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sports */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4"> Sports Facilities</h3>
              <p className="opacity-90">
                Professional cricket grounds, football fields, practice sessions,
                tournaments, and multi-sport facilities for schools, corporates,
                and enthusiasts.
              </p>
            </div>

            {/* Events */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4"> Event Venues</h3>
              <p className="opacity-90">
                Spacious grounds for weddings, birthdays, anniversaries, and
                corporate events. Flexible spaces with kitchen, stage, and support
                services.
              </p>
            </div>

            {/* Accommodation */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4"> Bamboo Stays</h3>
              <p className="opacity-90">
                Unique eco-friendly bamboo cottages for couples, families, groups,
                or corporate retreats. Modern comfort with a rustic vibe.
              </p>
            </div>

            {/* Adventure */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">
                 Adventure & Recreation
              </h3>
              <p className="opacity-90">
                Team-building adventures, trekking, cultural tours, yoga, star
                gazing, wellness, and fun activities for all ages.
              </p>
            </div>

            {/* Hospitality */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">🍴 Hospitality</h3>
              <p className="opacity-90">
                Multi-cuisine restaurant, catering services, outdoor BBQ, and
                traditional Haryanvi cooking experiences for groups and events.
              </p>
            </div>

            {/* Location */}
            <div className="p-6 bg-white/10 rounded-2xl shadow-lg backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4"> Location Advantage</h3>
              <p className="opacity-90">
                Just 25–30 km from Gurgaon, with excellent metro and highway
                connectivity, and the serene Aravali hills as the backdrop.
              </p>
            </div>
          </div>

          {/* Closing */}
          <p className="text-center mt-16 text-lg font-medium opacity-95">
            At FieldGrounds, your vision meets our venue —
            <br /> together we make every occasion extraordinary.
          </p>
        </div>
      </main>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
};

export default About;
