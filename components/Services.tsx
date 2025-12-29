
import React, { useState } from 'react';
import { ChevronRight, LayoutGrid, ArrowUpRight, Check } from 'lucide-react';
import { ServiceItem, UIContent } from '../types';
import { Reveal } from './Reveal';
import { useNavigate } from 'react-router-dom';

interface ServicesProps {
  title: string;
  subtitle: string;
  items: ServiceItem[];
  ui: UIContent;
  onNavigate?: (id: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ title, subtitle, items, ui, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<string>(items[0]?.id || '');
  const navigate = useNavigate();

  const handleServiceClick = (id: string) => {
    if (onNavigate) {
      onNavigate(`/services/${id}`);
    } else {
      navigate(`/services/${id}`);
    }
  };

  return (
    <section className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="fade-in">
            <div className="flex items-center gap-3 mb-8">
                <LayoutGrid className="text-brown dark:text-neon shrink-0" size={20} />
                <span className="text-sm font-bold tracking-[0.2em] uppercase text-brown dark:text-neon">{subtitle}</span>
            </div>
        </Reveal>

        <div className="flex flex-col gap-12">
          
          {/* Tabs Area - STRICT GRID */}
          <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
                {items.map((item, index) => {
                const isActive = activeTab === item.id;
                return (
                    // width="100%" is CRITICAL here to force the Reveal wrapper to expand
                    <Reveal key={item.id} delay={index * 50} variant="fade-up" width="100%">
                        <button
                            onClick={() => setActiveTab(item.id)}
                            className={`
                                w-full h-[80px] px-6 relative flex items-center justify-between
                                border rounded-lg transition-all duration-300 ease-out group overflow-hidden
                                ${isActive 
                                    ? 'bg-brown dark:bg-white text-white dark:text-black border-brown dark:border-white shadow-lg translate-y-0' 
                                    : 'bg-white/50 dark:bg-white/5 text-gray-500 hover:text-brown dark:hover:text-white border-charcoal/10 dark:border-white/10 hover:border-brown/30 dark:hover:border-white/30 hover:bg-white dark:hover:bg-white/10'
                                }
                            `}
                        >
                            {/* Left side: Number + Title */}
                            <div className="flex items-center gap-4 overflow-hidden">
                                <span className={`text-xs font-mono transition-colors duration-300 ${isActive ? 'text-white/70 dark:text-black/60' : 'opacity-40 group-hover:opacity-80'}`}>
                                    {item.number}
                                </span>
                                <span className={`text-sm font-display font-bold uppercase tracking-wider truncate transition-transform duration-300 ${isActive ? 'translate-x-1' : 'group-hover:translate-x-1'}`}>
                                    {item.title}
                                </span>
                            </div>

                            {/* Right side: Arrow */}
                            <ArrowUpRight size={16} className={`shrink-0 transition-all duration-300 ${isActive ? 'opacity-100 rotate-45' : 'opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0'}`} />
                            
                            {/* Active Indicator Line (Bottom) */}
                            {isActive && (
                                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/30 dark:bg-black/10"></div>
                            )}
                        </button>
                    </Reveal>
                );
                })}
            </div>
          </div>

          {/* Content Area */}
          <div className="min-h-[500px] relative mt-4">
             {items.map((item) => (
                 activeTab === item.id && (
                    <div key={item.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
                        <div className="p-1 md:p-8 rounded-3xl bg-transparent">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                                {/* Left Column: Text */}
                                <div>
                                    <Reveal delay={100} variant="slide-right">
                                        <div className="inline-block px-3 py-1 mb-6 border border-brown/30 dark:border-neon/30 rounded-full bg-brown/5 dark:bg-neon/5 backdrop-blur-sm">
                                            <span className="text-brown dark:text-neon text-xs font-bold tracking-widest uppercase">
                                                {ui.systemModule} {item.number}
                                            </span>
                                        </div>
                                    </Reveal>
                                    
                                    <Reveal delay={200} variant="fade-up">
                                        <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-charcoal dark:text-white mb-8 uppercase tracking-tight leading-none">
                                            {item.title}
                                        </h3>
                                    </Reveal>
                                    
                                    <Reveal delay={300} variant="fade-up">
                                        <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-200 font-medium mb-8 leading-relaxed">
                                            {item.shortDescription}
                                        </p>
                                    </Reveal>

                                    <Reveal delay={400} variant="fade-up">
                                        <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed max-w-xl">
                                            {item.longDescription}
                                        </p>
                                    </Reveal>
                                </div>

                                {/* Right Column: Features & CTA */}
                                <div className="flex flex-col justify-between">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                                        {item.features.map((feature, idx) => (
                                            <Reveal key={idx} delay={500 + (idx * 100)} variant="scale-up" width="100%">
                                                <div className="group/feature flex items-start gap-4 p-4 rounded-xl border border-charcoal/5 dark:border-white/5 bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 hover:border-brown/20 dark:hover:border-neon/20 transition-all duration-300 cursor-default">
                                                    <div className="mt-1 p-1 rounded-full bg-brown/10 dark:bg-neon/10 group-hover/feature:bg-brown dark:group-hover/feature:bg-neon transition-colors duration-300">
                                                        <Check size={12} className="text-brown dark:text-neon group-hover/feature:text-white dark:group-hover/feature:text-black transition-colors duration-300" />
                                                    </div>
                                                    <span className="text-charcoal dark:text-gray-300 text-sm font-medium tracking-wide uppercase group-hover/feature:text-brown dark:group-hover/feature:text-white transition-colors duration-300">
                                                        {feature}
                                                    </span>
                                                </div>
                                            </Reveal>
                                        ))}
                                    </div>

                                    <Reveal delay={900} variant="fade-up">
                                        <div className="flex justify-start">
                                            <button 
                                                onClick={() => handleServiceClick(item.id)}
                                                className="group relative inline-flex items-center gap-4 px-10 py-5 bg-charcoal dark:bg-white text-white dark:text-black font-bold uppercase tracking-wider text-sm overflow-hidden rounded-lg hover:shadow-2xl hover:shadow-brown/20 dark:hover:shadow-neon/20 transition-all duration-300 hover:-translate-y-1"
                                            >
                                                {/* Button Hover Fill Effect */}
                                                <div className="absolute inset-0 bg-brown dark:bg-neon translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                                                
                                                <span className="relative z-10">{item.cta || ui.viewDetails}</span>
                                                <ChevronRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" size={16} />
                                            </button>
                                        </div>
                                    </Reveal>
                                </div>
                            </div>
                        </div>
                    </div>
                 )
             ))}
          </div>

        </div>
      </div>
    </section>
  );
};
