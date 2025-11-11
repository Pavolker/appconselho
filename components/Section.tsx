
import React, { useRef } from 'react';
import useOnScreen from '../hooks/useOnScreen';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, '-100px');

  return (
    <section
      id={id}
      ref={ref}
      className={`container mx-auto px-6 py-20 md:py-28 transition-all duration-1000 transform ${className} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {children}
    </section>
  );
};

export default Section;
