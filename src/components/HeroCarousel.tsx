import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import slide1 from "@/assets/Images/HomePage/HeroSection/slide-1.jpg";
import slide2 from "@/assets/Images/HomePage/HeroSection/slide-2.jpg";
import slide3 from "@/assets/Images/HomePage/HeroSection/slide-3.jpg";
import slide4 from "@/assets/Images/HomePage/HeroSection/slide-4.jpg";
import slide5 from "@/assets/Images/HomePage/HeroSection/slide-5.jpg";

interface Slide {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: slide1,
    category: "Music Label",
    title: "The Bream Records",
    description: "Discover sounds that define generations. A premier music label nurturing artistic excellence.",
  },
  {
    id: 2,
    image: slide2,
    category: "Media & Entertainment",
    title: "The Light Bender Studios",
    description: "Crafting visual stories that captivate and inspire audiences worldwide.",
  },
  {
    id: 3,
    image: slide3,
    category: "Creative Agency",
    title: "South-West Hive",
    description: "Strategic advertising, branding, and social media solutions that elevate your brand.",
  },
  {
    id: 4,
    image: slide4,
    category: "Charity",
    title: "Foundation Urchin",
    description: "Building communities and transforming lives through meaningful charitable initiatives.",
  },
  {
    id: 5,
    image: slide5,
    category: "IP, Media & Talent",
    title: "House of Inara",
    description:
      "A flagship URCHIN'OBC universe merging storytelling, fashion, media, music, sports culture and franchising into one scalable IP ecosystem.",
  },
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentSlide(index);
      setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  const getSlideIndex = (offset: number) => {
    return (currentSlide + offset + slides.length) % slides.length;
  };

  return (
    <section className="relative min-h-[60vh] md:min-h-screen w-full overflow-hidden bg-background">
      {/* Blurred Background Image */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="h-full w-full object-cover blur-2xl scale-110"
          />
          <div className="absolute inset-0 bg-background/60" />
        </div>
      ))}

      {/* Main Carousel Container */}
      <div className="relative flex flex-col md:flex-row items-center justify-center pt-20 md:pt-16 px-4 md:h-screen">
        {/* Desktop Layout - 3 images */}
        <div className="hidden md:flex relative h-[60vh] w-full items-center justify-center gap-4">
          {/* Left Side Slide */}
          <div className="relative h-full w-1/4 overflow-hidden opacity-60 transition-all duration-700 hover:opacity-80">
            <img
              src={slides[getSlideIndex(-1)].image}
              alt={slides[getSlideIndex(-1)].title}
              className="h-full w-full object-cover scale-95 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
          </div>

          {/* Center Main Slide */}
          <div className="relative h-full w-1/2 overflow-hidden shadow-2xl">
            <div
              key={currentSlide}
              className="h-full w-full animate-zoom-out"
            >
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          {/* Right Side Slide */}
          <div className="relative h-full w-1/4 overflow-hidden opacity-60 transition-all duration-700 hover:opacity-80">
            <img
              src={slides[getSlideIndex(1)].image}
              alt={slides[getSlideIndex(1)].title}
              className="h-full w-full object-cover scale-95 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-background/80 to-transparent" />
          </div>
        </div>

        {/* Mobile Layout - Single image */}
        <div className="flex md:hidden flex-col items-center w-full">
          <div className="relative w-full h-[45vh] overflow-hidden shadow-2xl">
            <div
              key={currentSlide}
              className="h-full w-full animate-zoom-out"
            >
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          {/* Mobile Content - Below image */}
          <div className="w-full px-6 py-4 pb-2 text-center relative">
            {/* Mobile Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1 text-foreground/60 hover:text-accent transition-colors duration-300 md:hidden"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-foreground/60 hover:text-accent transition-colors duration-300 md:hidden"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            <span className="text-sm font-medium uppercase tracking-widest text-white">
              {slides[currentSlide].category}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-accent">
              {slides[currentSlide].title}
            </h2>
            <p className="mt-2 text-sm text-foreground/80 px-6">
              {slides[currentSlide].description}
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Content Overlay */}
      <div className="hidden md:block absolute bottom-32 left-1/2 -translate-x-1/2 text-center z-10">
        <div
          key={`content-${currentSlide}`}
          className="animate-fade-in"
        >
          <span className="text-sm font-medium uppercase tracking-widest text-white">
            {slides[currentSlide].category}
          </span>
          <h2 className="mt-2 font-display text-4xl font-bold text-accent md:text-5xl">
            {slides[currentSlide].title}
          </h2>
          <p className="mt-3 text-lg text-foreground/80 max-w-xl mx-auto">
            {slides[currentSlide].description}
          </p>
        </div>
      </div>

      {/* Navigation Arrows - Desktop Only */}
      <button
        onClick={prevSlide}
        className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 z-20 p-3 text-foreground/60 hover:text-accent transition-colors duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-10 h-10" />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 z-20 p-3 text-foreground/60 hover:text-accent transition-colors duration-300"
        aria-label="Next slide"
      >
        <ChevronRight className="w-10 h-10" />
      </button>

      {/* Bottom Controls */}
      <div className="relative mt-2 md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center gap-3 md:gap-6 z-20 bg-background/30 backdrop-blur-sm px-4 py-2 rounded-full mx-auto w-fit mb-2 md:mb-0">
        {/* Dots */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? "bg-accent w-4 md:w-6" 
                  : "bg-foreground/40 hover:bg-foreground/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Play/Pause */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center gap-1.5 md:gap-2 text-foreground/60 hover:text-accent transition-colors duration-300"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {isPlaying ? (
            <Pause className="w-3 h-3 md:w-4 md:h-4" />
          ) : (
            <Play className="w-3 h-3 md:w-4 md:h-4" />
          )}
          <span className="text-[10px] md:text-xs font-medium">
            {currentSlide + 1} / {slides.length}
          </span>
        </button>
      </div>
    </section>
  );
};

export default HeroCarousel;
