import { useEffect, useRef, useState } from 'react';
import BoundlessVideo from './BoundlessVideo';

interface VideoCardProps {
  src: string;
  shadow?: string;
  title?: string;
  animateFrom?: 'left' | 'right';
  delay?: number;
  className?: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  src,
  shadow = "#A0A0A040",
  title,
  animateFrom = 'left',
  delay = 0,
  className = ''
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setTimeout(() => {
              setIsVisible(true);
              setHasAnimated(true);
            }, delay);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [hasAnimated, delay]);


  return (
    <div
      ref={cardRef}
      className={`
        transform transition-all duration-700 ease-out
        ${isVisible 
          ? 'opacity-100 translate-x-0 translate-y-0' 
          : `opacity-0 ${animateFrom === 'left' 
              ? '-translate-x-16 translate-y-8' 
              : 'translate-x-16 translate-y-8'
            }`
        }
        ${className}
      `}
    >
      {title && (
        <h4 className="font-inter text-2xl font-bold mb-4">
          {title}
        </h4>
      )}
      
      <BoundlessVideo 
        src={src} 
        shadow={shadow} 
        className="w-full rounded-lg shadow-lg"
      />
    </div>
  );
};