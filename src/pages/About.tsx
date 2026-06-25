import { motion } from 'framer-motion';
import { Heart, Shield, Target, Users, PawPrint, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  { icon: Heart, title: 'Compassion First', description: 'Every animal deserves love, care, and a forever home. We put their wellbeing at the center of everything we do.' },
  { icon: Shield, title: 'Trust & Safety', description: 'We thoroughly vet all shelters and ensure every pet is healthy, vaccinated, and ready for adoption.' },
  { icon: Target, title: 'Perfect Matches', description: 'Our matching process considers lifestyle, experience, and personality to find the best fit for every family.' },
  { icon: Users, title: 'Community', description: 'We build a community of pet lovers who support each other throughout the adoption journey.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">About Us</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-dark font-display mt-3 mb-4">Our Mission</h1>
          <p className="text-lg text-dark-300 leading-relaxed max-w-2xl mx-auto">
            PetHome is a modern pet adoption platform dedicated to connecting loving families with pets in need. 
            We believe every animal deserves a second chance at a happy life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-primary-50 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6">
                <v.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-dark font-display mb-3">{v.title}</h3>
              <p className="text-sm text-dark-300 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-dark rounded-3xl p-8 lg:p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-6">
            <PawPrint className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white font-display mb-4">Ready to Make a Difference?</h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">Join thousands of families who have found their perfect companion through PetHome.</p>
          <Link
            to="/adopt"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-all shadow-lg shadow-primary/25"
          >
            Start Adopting <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
