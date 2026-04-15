import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Biens d\'exception', value: 12000, suffix: '+' },
  { label: 'Clients satisfaits', value: 8500, suffix: '+' },
  { label: 'Années d\'expérience', value: 20, suffix: '' },
  { label: 'Agents experts', value: 150, suffix: '+' },
];

const Stats = () => {
  return (
    <section className="py-20 bg-black border-y border-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-6xl font-bold text-amber-500 mb-2 tracking-tighter">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-gray-400 uppercase tracking-widest text-xs font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
