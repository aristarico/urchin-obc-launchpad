import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import slide2 from "@/assets/Images/HomePage/HeroSection/slide-2.jpg";
import slide5 from "@/assets/Images/HomePage/HeroSection/slide-5.jpg";

interface Slide {
  id: number;
  image: string;
  category: string;
  title: string;
  description: string;
  link?: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "",
    category: "Music Label",
    title: "Bream Records",
    description:
      "Bream Records is the official music label under URCHIN'OBC, dedicated to discovering, developing, and distributing African musical talent. The label blends creativity with strategy—turning raw talent into global artists through production, branding, and distribution.",
  },
  {
    id: 2,
    image: slide2,
    category: "Media & Entertainment",
    title: "Light Bender Studios",
    description:
      "Light Bender Studios is the creative production powerhouse of URCHIN'OBC, specializing in high-quality visual storytelling, media production, and immersive content experiences. From music videos and documentaries to branded campaigns and digital content, the studio transforms ideas into cinematic realities that resonate across global audiences.",
  },
  {
    id: 3,
    image: "",
    category: "Digital Media",
    title: "South West Hive",
    description:
      "South West Hive is a digital media and content distribution platform designed to amplify African voices, trends, and talent. It serves as the social engine of URCHIN'OBC—connecting creators, audiences, and brands through engaging, high-impact content across multiple platforms.",
    link: "/south-west-hive"
  },
  {
    id: 4,
    image: "",
    category: "Social Impact",
    title: "Foundation Urchin",
    description:
      "The URCHIN'OBC Foundation is the social impact arm of the organization, focused on nurturing talent, empowering youth, and creating access to opportunities through art, technology, and innovation. It operates programs that identify and develop the next generation of creators, leaders, and innovators across Africa.",
    link: "/foundation"
  },
  {
    id: 5,
    image: slide5,
    category: "Merchandising & IP",
    title: "Darkling Franchise",
    description:
      "Darkling Franchise is the merchandising and image-rights arm of URCHIN'OBC, managing brand identity, fashion collaborations, and intellectual property monetization. It transforms culture into wearable expression while protecting and scaling the commercial value of talent and brand assets.",
  },
  {
    id: 6,
    image: "",
    category: "Events & Experiences",
    title: "Shades of URCHIN",
    description:
      "Shades of URCHIN is the experiential and events division of URCHIN'OBC, curating live shows, performances, and cultural activations that celebrate art, music, and community. It brings the brand to life through immersive experiences that connect audiences to talent in powerful ways.",
  },
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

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
          className={`absolute inset-0 transition-opacity duration-700 ${index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
        >
          {slide.image ? (
            <img
              src={slide.image}
              alt=""
              className="h-full w-full object-cover blur-2xl scale-110"
            />
          ) : (
            <div className="h-full w-full bg-secondary/20" />
          )}
          <div className="absolute inset-0 bg-background/60" />
        </div>
      ))}

      {/* Main Carousel Container */}
      <div className="relative flex flex-col md:flex-row items-center justify-center pt-8 px-4 md:h-screen">
        {/* Desktop Layout - 3 images */}
        <div className="hidden md:flex flex-col items-center w-full">
          <div className="relative h-[60vh] w-full flex items-center justify-center gap-4">
            {/* Left Side Slide */}
            <div className="relative h-full w-1/4 overflow-hidden opacity-60 transition-all duration-700 hover:opacity-80">
              {slides[getSlideIndex(-1)].image ? (
                <img
                  src={slides[getSlideIndex(-1)].image}
                  alt={slides[getSlideIndex(-1)].title}
                  className="h-full w-full object-cover scale-95 transition-transform duration-700"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 p-4 scale-95">
                  <span className="text-foreground/40 text-xs font-bold uppercase tracking-widest text-center">{slides[getSlideIndex(-1)].title}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
            </div>

            {/* Center Main Slide */}
            <div 
              className={`relative h-full w-1/2 overflow-hidden shadow-2xl ${slides[currentSlide].link ? 'cursor-pointer' : ''}`}
              onClick={() => slides[currentSlide].link && navigate(slides[currentSlide].link)}
            >
              <div
                key={currentSlide}
                className="h-full w-full animate-zoom-out"
              >
                {slides[currentSlide].image ? (
                  <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 p-4">
                    <span className="text-foreground/40 text-xl font-bold uppercase tracking-widest text-center">{slides[currentSlide].title}</span>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Right Side Slide */}
            <div className="relative h-full w-1/4 overflow-hidden opacity-60 transition-all duration-700 hover:opacity-80">
              {slides[getSlideIndex(1)].image ? (
                <img
                  src={slides[getSlideIndex(1)].image}
                  alt={slides[getSlideIndex(1)].title}
                  className="h-full w-full object-cover scale-95 transition-transform duration-700"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 p-4 scale-95">
                  <span className="text-foreground/40 text-xs font-bold uppercase tracking-widest text-center">{slides[getSlideIndex(1)].title}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-l from-background/80 to-transparent" />
            </div>
          </div>

          {/* Desktop Content - Below image */}
          <div className="w-full px-6 py-6 text-center relative flex items-center justify-center gap-4">
            {/* Desktop Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="p-3 text-foreground/60 hover:text-accent transition-colors duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            <div
              key={`content-${currentSlide}`}
              className="animate-fade-in flex-1"
            >
              <span className="text-xs font-medium uppercase tracking-widest text-white">
                {slides[currentSlide].category}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-accent">
                {slides[currentSlide].title}
              </h2>
              <p className="mt-2 text-sm text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                {slides[currentSlide].description}
              </p>
              {slides[currentSlide].link && (
                <button 
                  onClick={() => navigate(slides[currentSlide].link!)}
                  className="mt-4 px-6 py-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 rounded-full text-sm font-medium transition-colors duration-300 inline-flex items-center gap-2"
                >
                  Explore Now <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 text-foreground/60 hover:text-accent transition-colors duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          </div>
        </div>

        {/* Mobile Layout - Single image */}
        <div className="flex md:hidden flex-col items-center w-full">
          <div 
            className={`relative w-full h-[45vh] overflow-hidden shadow-2xl ${slides[currentSlide].link ? 'cursor-pointer' : ''}`}
            onClick={() => slides[currentSlide].link && navigate(slides[currentSlide].link)}
          >
            <div
              key={currentSlide}
              className="h-full w-full animate-zoom-out"
            >
              {slides[currentSlide].image ? (
                <img
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 p-4">
                  <span className="text-foreground/40 text-lg font-bold uppercase tracking-widest text-center">{slides[currentSlide].title}</span>
                </div>
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          {/* Mobile Content - Below image */}
          <div className="w-full px-4 py-5 pb-3 text-center relative flex items-center justify-center gap-2">
            {/* Mobile Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="p-1 text-foreground/60 hover:text-accent transition-colors duration-300 md:hidden"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex-1">
              <span className="text-sm font-medium uppercase tracking-widest text-white">
                {slides[currentSlide].category}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-accent">
                {slides[currentSlide].title}
              </h2>
              <p className="mt-2 text-sm text-foreground/80 px-2 leading-relaxed">
                {slides[currentSlide].description}
              </p>
              {slides[currentSlide].link && (
                <button 
                  onClick={() => navigate(slides[currentSlide].link!)}
                  className="mt-3 px-4 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 rounded-full text-xs font-medium transition-colors duration-300 inline-flex items-center gap-2"
                >
                  Explore Now <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              onClick={nextSlide}
              className="p-1 text-foreground/60 hover:text-accent transition-colors duration-300 md:hidden"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>



      {/* Bottom Controls */}
      <div className="relative mt-[13px] md:absolute md:bottom-[7px] md:left-1/2 md:-translate-x-1/2 flex items-center justify-center gap-3 md:gap-6 z-20 bg-background/30 backdrop-blur-sm px-4 py-2 rounded-full mx-auto w-fit mb-2 md:mb-0">
        {/* Dots */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${index === currentSlide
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
