import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Heart, Shield, Home as HomeIcon, Users, Dog, PawPrint,
  Star, ChevronRight
} from 'lucide-react';
import { api } from '../lib/api.js';
import PetCard from '../components/PetCard.js';

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  image: string;
  description: string;
  status: string;
}

const stats = [
  { icon: Dog, value: 2_847, label: 'Total Pets', suffix: '+' },
  { icon: Heart, value: 1_523, label: 'Successful Adoptions', suffix: '+' },
  { icon: Users, value: 5_600, label: 'Happy Families', suffix: '+' },
  { icon: PawPrint, value: 3_200, label: 'Active Users', suffix: '+' },
];

const whyAdopt = [
  {
    icon: Heart,
    title: 'Save a Life',
    description: 'Every adoption gives a homeless animal a second chance at a loving family and a happy life.',
  },
  {
    icon: Shield,
    title: 'Health Assured',
    description: 'All our pets are vaccinated, health-checked, and ready to join their new families safely.',
  },
  {
    icon: HomeIcon,
    title: 'Perfect Match',
    description: 'Our matching system helps you find the pet whose personality and needs fit your lifestyle.',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join a community of pet lovers and get support throughout your adoption journey.',
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Adopted Luna',
    text: 'PetHome made the adoption process so seamless. Luna has been the best companion for our family.',
    avatar: 'SM',
  },
  {
    name: 'James Rodriguez',
    role: 'Adopted Max',
    text: 'From browsing to bringing Max home, everything was smooth. The team really cares about the animals.',
    avatar: 'JR',
  },
  {
    name: 'Emily Chen',
    role: 'Adopted Bella',
    text: 'Bella is the light of our lives. Thank you PetHome for connecting us with our perfect match.',
    avatar: 'EC',
  },
];

export default function Home() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [animatedStats, setAnimatedStats] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    api.get('/pets').then(({ data }) => setPets(data.pets?.slice(0, 4) || [])).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const duration = 2000;
    const frameRate = 30;
    const totalFrames = duration / (1000 / frameRate);
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setAnimatedStats(stats.map((s) => Math.floor(s.value * easeOut)));
      if (frame >= totalFrames) clearInterval(interval);
    }, 1000 / frameRate);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-light">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1920&auto=format&fit=crop"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-dark-900/60 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-medium text-primary-200 tracking-wider uppercase">Welcome to PetHome</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white font-display leading-tight mb-6">
              Find Your <span className="text-primary">Forever</span> Friend
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-lg">
              Connect loving families with pets in need of a home. Every adoption is a story of hope, love, and new beginnings.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/adopt"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40"
              >
                Adopt Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 backdrop-blur-sm transition-all"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-primary-50 rounded-2xl p-6 lg:p-8 text-center hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-dark font-display mb-1">
                  {animatedStats[i].toLocaleString()}{stat.suffix}
                </div>
                <div className="text-sm text-dark-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-20 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Featured</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-dark font-display mt-2">Meet Our Pets</h2>
              <p className="text-dark-300 mt-2">These lovely companions are waiting for their forever homes</p>
            </div>
            <Link to="/adopt" className="hidden sm:flex items-center gap-2 text-primary font-medium hover:text-accent transition-colors">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pets.map((pet, i) => (
                <PetCard key={pet.id} pet={pet} index={i} showFavorite={false} />
              ))}
            </div>
          )}

          <div className="sm:hidden mt-8 text-center">
            <Link to="/adopt" className="inline-flex items-center gap-2 text-primary font-medium">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Adopt */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-dark font-display mt-2">Why Adopt?</h2>
            <p className="text-dark-300 mt-3 max-w-2xl mx-auto">Adopting a pet is one of the most rewarding experiences. Here is why thousands choose PetHome.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyAdopt.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group bg-light rounded-2xl p-8 border border-primary-50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-dark font-display mb-3">{item.title}</h3>
                <p className="text-sm text-dark-300 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">Stories</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-dark font-display mt-2">Happy Families</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 border border-primary-50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-dark-300 mb-6 leading-relaxed">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-dark text-sm">{t.name}</div>
                    <div className="text-xs text-dark-300">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white font-display mb-4">
            Ready to Find Your Companion?
          </h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Join thousands of happy families who found their perfect match through PetHome.
          </p>
          <Link
            to="/adopt"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-medium hover:bg-accent transition-all shadow-lg shadow-primary/25"
          >
            Start Browsing <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-primary-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <PawPrint className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-dark font-display">
                  PET<span className="text-primary">HOME</span>
                </span>
              </div>
              <p className="text-sm text-dark-300 leading-relaxed">Connecting loving families with pets in need of a home. Every adoption is a new beginning.</p>
            </div>
            <div>
              <h4 className="font-semibold text-dark mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-sm text-dark-300 hover:text-primary transition-colors">Home</Link></li>
                <li><Link to="/adopt" className="text-sm text-dark-300 hover:text-primary transition-colors">Adopt</Link></li>
                <li><Link to="/about" className="text-sm text-dark-300 hover:text-primary transition-colors">About</Link></li>
                <li><Link to="/login" className="text-sm text-dark-300 hover:text-primary transition-colors">Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-dark mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-dark-300">
                <li>hello@pethome.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Pet Lane, San Francisco</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-dark mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {['Facebook', 'Twitter', 'Instagram'].map((s) => (
                  <div key={s} className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center text-dark-300 hover:bg-primary hover:text-white transition-colors cursor-pointer text-xs font-medium">
                    {s[0]}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-primary-100 mt-12 pt-8 text-center text-sm text-dark-300">
            PetHome. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
