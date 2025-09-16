import React, { useState } from "react";
import { Camera, Play, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom"; // 👈 added

// ✅ Import actual images (featured ones for homepage preview)
import cricketImg from "@/assets/cricket.jpeg";
import campfireImg from "@/assets/campfire.jpeg";
import summitImg from "@/assets/summit.jpeg";
import trek1Img from "@/assets/trek1.jpeg";
import hutImg from "@/assets/hut.jpeg";
import hut2Img from "@/assets/hut2.jpeg";
import eventImg from "@/assets/event.jpeg";
import event3Img from "@/assets/event3.jpeg";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "sports", label: "Sports" },
    { id: "stays", label: "Night Stays" },
    { id: "trekking", label: "Trekking" },
    { id: "events", label: "Events" },
  ];

  const galleryItems = [
    {
      id: 1,
      category: "sports",
      type: "image",
      title: "Cricket Match",
      description: "Professional cricket ground in action",
      image: cricketImg,
    },
    {
      id: 2,
      category: "stays",
      type: "image",
      title: "Cozy Night Hut",
      description: "Comfortable accommodation under stars",
      image: hutImg,
    },
    {
      id: 3,
      category: "stays",
      type: "image",
      title: "Open Field Hut Stay",
      description: "Peaceful stay with scenic views",
      image: hut2Img,
    },
    {
      id: 4,
      category: "events",
      type: "image",
      title: "Cultural Event",
      description: "Memorable moments with friends & family",
      image: eventImg,
    },
    {
      id: 5,
      category: "events",
      type: "image",
      title: "Birthday Celebration",
      description: "Fun outdoor birthday party",
      image: event3Img,
    },
    {
      id: 6,
      category: "trekking",
      type: "image",
      title: "Mountain Trail",
      description: "Scenic trekking route",
      image: trek1Img,
    },
    {
      id: 7,
      category: "trekking",
      type: "image",
      title: "Summit View",
      description: "Breathtaking panoramic views",
      image: summitImg,
    },
    {
      id: 8,
      category: "stays",
      type: "image",
      title: "Campfire Evening",
      description: "Relaxing evening by the fire",
      image: campfireImg,
    },
  ];

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center bg-secondary/10 rounded-full px-4 py-2 mb-4">
            <Camera className="w-4 h-4 text-secondary mr-2" />
            <span className="text-sm font-medium text-secondary">Gallery</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Capturing
            <span className="block text-gradient">Memorable Moments</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our collection of exciting sports matches, peaceful night stays,
            adventurous treks, and joyful celebrations.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(({ id, label }) => (
            <Button
              key={id}
              variant={activeCategory === id ? "default" : "outline"}
              onClick={() => setActiveCategory(id)}
              className={activeCategory === id ? "btn-hero" : "hover:bg-muted"}
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-xl overflow-hidden card-hover cursor-pointer fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <Eye className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-medium">View Image</p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-xs font-medium text-foreground capitalize">
                  {item.category}
                </span>
              </div>

              {/* Video Play Button */}
              {item.type === "video" && (
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <Play className="w-4 h-4 text-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Link to="/gallery">
            <Button size="lg" className="btn-secondary">
              <Eye className="w-5 h-5 mr-2" />
              View Full Gallery
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
