import { useState, useEffect, useRef } from 'react';

export const About = () => {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isPortraitVisible, setIsPortraitVisible] = useState(false);
  const [isFrameVisible, setIsFrameVisible] = useState(false);
  const [isPortraitRevealed, setIsPortraitRevealed] = useState(false);
  const [animateSkills, setAnimateSkills] = useState(false);
  const [animateText, setAnimateText] = useState(false);
  const [skillBarsAnimated, setSkillBarsAnimated] = useState<boolean[]>([]);
  const [experienceAnimated, setExperienceAnimated] = useState<boolean[]>([]);
  const [activeExperience, setActiveExperience] = useState<number | null>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Frame appearance first
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsFrameVisible(true), 300);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (portraitRef.current) {
      observer.observe(portraitRef.current);
    }

    return () => {
      if (portraitRef.current) {
        observer.unobserve(portraitRef.current);
      }
    };
  }, []);

  // Portrait reveal after frame
  useEffect(() => {
    if (isFrameVisible) {
      setTimeout(() => setIsPortraitVisible(true), 600);
      setTimeout(() => setIsPortraitRevealed(true), 1200);
    }
  }, [isFrameVisible]);

  const skills = [
    { name: "Blender", level: 95, color: "#FF6B35" },
    { name: "Cinema 4D", level: 88, color: "#4ECDC4" },
    { name: "After Effects", level: 92, color: "#45B7D1" },
    { name: "Substance Painter", level: 85, color: "#96CEB4" },
    { name: "Houdini", level: 78, color: "#FFEAA7" },
    { name: "Unreal Engine", level: 82, color: "#DDA0DD" }
  ];

  const experiences = [
    {
      year: "2023-Present",
      title: "Senior 3D Artist",
      company: "Dream Render VFX Studios",
      description: "Leading complex 3D visualization projects for major brands, specializing in product animation and architectural visualization."
    },
    {
      year: "2021-2023",
      title: "3D Generalist",
      company: "Creative Labs",
      description: "Developed stunning visual effects and animations for advertising campaigns and digital media projects."
    },
    {
      year: "2019-2021",
      title: "Junior VFX Artist",
      company: "Motion Graphics Studio",
      description: "Created motion graphics and visual effects for commercials, music videos, and digital content."
    }
  ];

  return (
    <div className="py-12 sm:py-20 bg-gradient-to-br from-stone-50 to-stone-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 mb-4 sm:mb-6">
            About Me
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-stone-700 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Portrait Section */}
          <div 
            ref={portraitRef}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div 
                className={`absolute -inset-4 sm:-inset-6 bg-gradient-to-br from-stone-300 to-stone-400 rounded-2xl transition-all duration-1000 ${
                  isFrameVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ 
                  transform: isFrameVisible ? 'rotate(-2deg)' : 'rotate(-8deg)',
                  zIndex: 1
                }}
              ></div>
              
              {/* Main Portrait Container */}
              <div 
                className={`relative bg-white p-4 sm:p-6 rounded-xl shadow-lg transition-all duration-1000 delay-300 ${
                  isPortraitVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ zIndex: 2 }}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img 
                    src="/images/me.jpg" 
                    alt="Pravin Patil - 3D Artist" 
                    className={`w-full h-80 sm:h-96 object-cover transition-all duration-1000 delay-600 ${
                      isPortraitRevealed ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                    }`}
                  />
                  
                  {/* Overlay Text */}
                  <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-6 text-white transition-all duration-1000 delay-900 ${
                    isPortraitRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}>
                    <p className="font-inter text-sm sm:text-base font-medium">
                      "Creating digital worlds one render at a time"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6 sm:space-y-8">
            {/* Bio Text */}
            <div 
              ref={textRef}
              className={`transition-all duration-1000 delay-500 ${
                animateText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-stone-900 mb-4 sm:mb-6">
                Passionate Digital Artist
              </h3>
              <div className="space-y-4 text-stone-700 font-inter text-sm sm:text-base leading-relaxed">
                <p>
                  Welcome to my creative universe! I'm Pravin Patil, a passionate 3D artist and VFX creator 
                  with over 5 years of experience in bringing imagination to life through stunning digital art.
                </p>
                <p>
                  My journey began with a fascination for the intersection of technology and artistry. 
                  Today, I specialize in creating immersive 3D experiences, photorealistic product visualizations, 
                  and experimental digital sculptures that push the boundaries of visual storytelling.
                </p>
                <p>
                  From conceptual art to final render, I believe in the power of details and the magic 
                  that happens when creativity meets technical precision.
                </p>
              </div>
            </div>

            {/* Skills Section */}
            <div 
              ref={skillsRef}
              className={`transition-all duration-1000 delay-700 ${
                animateSkills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h4 className="font-playfair text-xl sm:text-2xl font-bold text-stone-900 mb-4 sm:mb-6">
                Technical Expertise
              </h4>
              <div className="space-y-3 sm:space-y-4">
                {skills.map((skill, index) => (
                  <div 
                    key={skill.name}
                    className="group cursor-pointer"
                    onMouseEnter={() => setActiveSkill(skill.name)}
                    onMouseLeave={() => setActiveSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-inter font-medium text-stone-900 text-sm sm:text-base">
                        {skill.name}
                      </span>
                      <span className="text-xs sm:text-sm text-stone-600 font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2 sm:h-3 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 relative ${
                          skillBarsAnimated[index] ? 'opacity-100' : 'opacity-0'
                        }`}
                        style={{ 
                          width: skillBarsAnimated[index] ? `${skill.level}%` : '0%',
                          backgroundColor: skill.color,
                          transitionDelay: `${index * 150}ms`
                        }}
                      >
                        {/* Shimmer effect */}
                        <div 
                          className={`absolute top-0 left-0 h-full w-6 sm:w-8 bg-white/30 ${
                            activeSkill === skill.name || isMobile ? 'animate-shimmer' : ''
                          }`}
                          style={{ 
                            transform: 'skewX(-15deg)',
                            filter: 'blur(1px)'
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div 
          ref={experienceRef}
          className="mt-12 sm:mt-20"
        >
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-stone-900 text-center mb-8 sm:mb-12">
            Professional Journey
          </h3>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 sm:space-y-8">
              {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className={`relative transition-all duration-700 ${
                    experienceAnimated[index] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                  onMouseEnter={() => setActiveExperience(index)}
                  onMouseLeave={() => setActiveExperience(null)}
                >
                  <div className={`bg-white rounded-xl p-6 sm:p-8 shadow-lg border-l-4 transition-all duration-300 ${
                    activeExperience === index ? 'border-l-stone-700 shadow-xl transform scale-[1.02]' : 'border-l-stone-300'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h4 className="font-playfair text-lg sm:text-xl font-bold text-stone-900 mb-1">
                          {exp.title}
                        </h4>
                        <p className="font-inter text-sm sm:text-base font-medium text-stone-600 mb-2 sm:mb-0">
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-inter text-xs sm:text-sm font-medium text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
                        {exp.year}
                      </span>
                    </div>
                    <p className="font-inter text-sm sm:text-base text-stone-700 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};