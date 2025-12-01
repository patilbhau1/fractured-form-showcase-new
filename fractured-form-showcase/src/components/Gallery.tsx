import BoundlessVideo from "./BoundlessVideo";
import { useState, useEffect } from 'react';
import { VideoCard } from './VideoCard';

const brandVideos = [
  {
    src: "/videos/Brand_collab_beear.mp4",
    title: "Fruit Beer Ad",
    description: "A vibrant and refreshing animation showcasing a new fruit beer, emphasizing its natural ingredients and crisp taste.",
    shadow: "#C97B3C40",
  },
  {
    src: "/videos/Explore the magic of Moon Watch _ Commercial _ Product commercial.mp4",
    title: "Moon Watch Commercial",
    description: "An elegant commercial highlighting the intricate design and celestial inspiration of the Moon Watch, blending luxury with cosmic wonder.",
    shadow: "#C9C9C933",
  },
  {
    src: "/videos/ssvid.net--Lipstick-Cosmetics-Product-Animation-blender_v720P.mp4",
    title: "Lipstick Animation",
    description: "A sleek and sophisticated product animation for a new line of lipsticks, focusing on rich colors and smooth application.",
    shadow: "#D67B7B40",
  },
  {
    src: "/videos/ssvid.net--buds-product-visualization-3d-animation-blender_1080p.mp4",
    title: "Earbuds Visualization",
    description: "A detailed 3D visualization of cutting-edge earbuds, showcasing their ergonomic design, sound quality, and advanced features.",
    shadow: "#6BAE7540",
  },
  {
    src: "/videos/ssvid.net--coffee-drink-coffee-drink-coffee-blender_v720P.mp4",
    title: "Coffee Drink Animation",
    description: "An inviting animation for a coffee drink, capturing the warmth and aroma of freshly brewed coffee with a modern twist.",
    shadow: "#8B5A3C40",
  },
  {
    src: "/videos/naturals_ice_cream_ad.mp4",
    title: "Naturals Ice Cream Ad",
    description: "A delightful and playful advertisement for Naturals ice cream, emphasizing its natural flavors and creamy texture.",
    shadow: "#4A7A3D40",
  },
];

const experimentalVideos = [
  {
    src: "/videos/Concept_for_book_aniamtion_raw.mp4",
    title: "Book Animation Concept",
    description: "An experimental concept exploring the transformation of static text into dynamic visual storytelling.",
    shadow: "#8B5A3C40",
  },
  {
    src: "/videos/Fibal_book animation.mp4",
    title: "Final Book Animation",
    description: "The completed book animation showcasing advanced particle systems and typography dynamics.",
    shadow: "#6B8E7A40",
  },
  {
    src: "/videos/minicar_vfx _raw.mp4",
    title: "Mini Car VFX Raw",
    description: "Raw footage of experimental visual effects applied to a miniature car scene.",
    shadow: "#7B6B8E40",
  },
  {
    src: "/videos/Minicar_vfx_final.mp4",
    title: "Mini Car VFX Final",
    description: "Final render of the mini car VFX project with enhanced lighting and post-processing.",
    shadow: "#8E6B7B40",
  },
  {
    src: "/videos/Cookie_brand collabe.mp4",
    title: "Cookie Brand Collaboration",
    description: "A creative collaboration project featuring experimental approaches to food product visualization.",
    shadow: "#D4A574C0",
  }
];

export const Gallery = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.getAttribute('data-section');
            if (sectionName) {
              setVisibleSections(prev => new Set([...prev, sectionName]));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach(section => observer.observe(section));

    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, []);

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-stone-50 to-stone-100">
      <div className="container mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16" data-section="gallery-header">
          <h2 className={`font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-stone-900 transition-all duration-1000 ${
            visibleSections.has('gallery-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Gallery
          </h2>
          <div className={`w-16 sm:w-24 h-1 bg-stone-700 mx-auto transition-all duration-1000 delay-300 ${
            visibleSections.has('gallery-header') ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
          <p className={`mt-4 sm:mt-6 text-base sm:text-lg text-stone-600 font-inter max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
            visibleSections.has('gallery-header') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Explore my collection of brand collaborations and experimental 3D art
          </p>
        </div>

        {/* Brand Collaborations Section */}
        <div 
          className="mb-16 sm:mb-20" 
          data-section="brand-section"
          onMouseEnter={() => setHoveredSection('brand')}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div className={`text-center mb-8 sm:mb-12 transition-all duration-800 ${
            visibleSections.has('brand-section') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-2 sm:mb-4">
              Brand Collaborations
            </h3>
            <p className="text-sm sm:text-base text-stone-600 font-inter">
              Professional work showcasing product animations and commercial projects
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {brandVideos.map((video, index) => (
              <VideoCard
                key={index}
                src={video.src}
                title={video.title}
                shadow={video.shadow}
                animateFrom={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 100}
                className="group"
              />
            ))}
          </div>
        </div>

        {/* Experimental Works Section */}
        <div 
          className="mb-12 sm:mb-16" 
          data-section="experimental-section"
          onMouseEnter={() => setHoveredSection('experimental')}
          onMouseLeave={() => setHoveredSection(null)}
        >
          <div className={`text-center mb-8 sm:mb-12 transition-all duration-800 ${
            visibleSections.has('experimental-section') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-2 sm:mb-4">
              Experimental Works
            </h3>
            <p className="text-sm sm:text-base text-stone-600 font-inter">
              Creative explorations pushing the boundaries of 3D art and visual storytelling
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {experimentalVideos.map((video, index) => (
              <VideoCard
                key={index}
                src={video.src}
                title={video.title}
                shadow={video.shadow}
                animateFrom={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 150}
                className="group"
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 sm:mt-12" data-section="explore-btn">
          <div className="relative inline-block">
            <a 
              href="https://www.instagram.com/3d_artist.pravin?igsh=ejI5NTZiOWYzbjVj" 
              target="_blank"
              rel="noopener noreferrer"
              className={`
                relative inline-block px-6 sm:px-8 py-3 sm:py-4 bg-stone-700 text-white font-inter font-medium rounded-lg
                transition-all duration-300 ease-out group
                hover:bg-stone-800 hover:scale-105 hover:shadow-lg hover:-translate-y-1
                ${visibleSections.has('explore-btn') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
              `}
            >
              <span className="relative z-10 flex items-center gap-2 text-sm sm:text-base">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Follow on Instagram
              </span>
              
              {/* Hover background */}
              <div className="absolute inset-0 bg-gradient-to-r from-stone-600 to-stone-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};