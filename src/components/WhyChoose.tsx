import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldAlert, Truck, Headphones, HelpCircle } from 'lucide-react';

export default function WhyChoose() {
  const benefits = [
    {
      id: 'cert',
      title: 'Certified Products',
      desc: 'Lorem ipsum products are tested, graded and certified by internal Laptop_shop technicians.',
      icon: Award,
    },
    {
      id: 'warranty',
      title: 'Official Warranty',
      desc: 'Comes with an extensive 2-year full system hardware warranty covering screen & motherboard.',
      icon: ShieldAlert,
    },
    {
      id: 'shipping',
      title: 'Worldwide Shipping',
      desc: 'Import rate deals with fast priority lines shipping worldwide inside bubble-wrapped flight-crates.',
      icon: Truck,
    },
    {
      id: 'support',
      title: '24/7 Tech Support',
      desc: 'Instantly talk to live human developers for troubleshooting hardware or configuration setups.',
      icon: Headphones,
    },
  ];

  return (
    <div className="space-y-6" id="why-choose-block">
      {/* Title */}
      <div className="text-center sm:text-left">
        <h2 className="font-display text-xl font-bold text-white flex items-center justify-center sm:justify-start gap-2">
          <span className="w-1.5 h-5 bg-cyan-400 rounded-full" />
          Why Choose Laptop_shop
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Produced clean layout and tech-themed icons.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-4" id="why-choose-grid">
        {benefits.map((bene) => {
          const Icon = bene.icon;
          return (
            <motion.div
              key={bene.id}
              whileHover={{ scale: 1.02, borderColor: 'rgba(6,182,212,0.4)' }}
              className="rounded-xl border border-slate-900 bg-slate-950/40 p-4 transition-colors flex items-start space-x-3 group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/10 bg-cyan-950/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-cyan-400 transition-all shrink-0">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-display text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {bene.title}
                </h3>
                <p className="text-[10px] text-slate-500 leading-normal line-clamp-2 select-none">
                  {bene.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
