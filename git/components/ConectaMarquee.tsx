import React from 'react';

// --- Ghost Icon Component ---
// The CSS for `.ghost` and its color modifiers (.one, .two, etc.) is in index.html
const MarqueeGhost: React.FC<{ colorClass: string; nameClass: string }> = ({ colorClass, nameClass }) => (
    <div className="transform scale-[1.5] md:scale-[2]">
        <div className={`ghost ${colorClass} ${nameClass}`}></div>
    </div>
);

const animatedIcons = [
    <MarqueeGhost key="ghost1" colorClass="four" nameClass="blinky" />, // Blinky is red
    <MarqueeGhost key="ghost2" colorClass="two" nameClass="clyde" />, // Clyde is orange
    <MarqueeGhost key="ghost3" colorClass="one" nameClass="inky" />, // Inky is blue
    <MarqueeGhost key="ghost4" colorClass="three" nameClass="pinky" />, // Pinky is pink/purple
];


interface MarqueeItemProps {
    text: string;
    icon: React.ReactNode;
    textClassName?: string;
}

const MarqueeItem: React.FC<MarqueeItemProps> = ({ text, icon, textClassName }) => (
    <span className="items-center gap-12 inline-flex uppercase font-bold font-stroy tracking-widest text-8xl lg:text-[100px] mx-6">
        <span className={textClassName}>{text}</span>
        <div className="w-12 h-12 md:w-16 md:h-16 aspect-square shrink-0 flex items-center justify-center">
            {icon}
        </div>
    </span>
);

interface ConectaMarqueeProps {
    text: string;
    theme?: 'light' | 'dark';
    textClassName?: string;
}

const ConectaMarquee: React.FC<ConectaMarqueeProps> = ({ text, theme = 'light', textClassName }) => {
  const sectionBgColor = theme === 'light' ? 'bg-white text-black' : 'bg-black text-white';
  const borderColor = theme === 'light' ? 'border-black' : 'border-white';
  
  const marqueeItemsCount = animatedIcons.length;

  return (
    <section className={`${sectionBgColor} ${borderColor} py-9 overflow-hidden`}>
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee flex-shrink-0">
          {Array.from({ length: marqueeItemsCount }).map((_, i) => (
            <MarqueeItem key={i} text={text} icon={animatedIcons[i]} textClassName={textClassName} />
          ))}
        </div>
        <div className="animate-marquee flex-shrink-0" aria-hidden="true">
          {Array.from({ length: marqueeItemsCount }).map((_, i) => (
            <MarqueeItem key={`clone-${i}`} text={text} icon={animatedIcons[i]} textClassName={textClassName} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConectaMarquee;