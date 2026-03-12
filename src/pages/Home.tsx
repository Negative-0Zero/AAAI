import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Trophy, 
  Sparkles, 
  Users, 
  TrendingUp,
  ChevronRight,
  Star,
  Calendar
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero3D from "@/components/Hero3D";
import AnimatedButton from "@/components/AnimatedButton";
import CategoryCarousel from "@/components/CategoryCarousel";

gsap.registerPlugin(ScrollTrigger);

const sampleCategories = [
  {
    id: "1",
    name: "Anime of the Year",
    description: "The most outstanding anime that captured our hearts this year",
    imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800",
    nominees: [
      { id: "n1", name: "Attack on Titan", anime: "Attack on Titan" },
      { id: "n2", name: "Jujutsu Kaisen", anime: "Jujutsu Kaisen" },
      { id: "n3", name: "Demon Slayer", anime: "Demon Slayer" },
      { id: "n4", name: "Chainsaw Man", anime: "Chainsaw Man" },
    ],
  },
  {
    id: "2",
    name: "Best Protagonist",
    description: "The character who carried their story with unmatched charisma",
    imageUrl: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=800",
    nominees: [
      { id: "n5", name: "Eren Yeager", anime: "Attack on Titan" },
      { id: "n6", name: "Gojo Satoru", anime: "Jujutsu Kaisen" },
      { id: "n7", name: "Tanjiro Kamado", anime: "Demon Slayer" },
    ],
  },
  {
    id: "3",
    name: "Best Antagonist",
    description: "The villain who made us question our own morality",
    imageUrl: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=800",
    nominees: [
      { id: "n8", name: "Mahito", anime: "Jujutsu Kaisen" },
      { id: "n9", name: "Muzan Kibutsuji", anime: "Demon Slayer" },
      { id: "n10", name: "Zeke Yeager", anime: "Attack on Titan" },
    ],
  },
  {
    id: "4",
    name: "Best Opening",
    description: "The song that got us hyped every single episode",
    imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    nominees: [
      { id: "n11", name: "Idol - Oshi no Ko", anime: "Oshi no Ko" },
      { id: "n12", name: "Kaikai Kitan", anime: "Jujutsu Kaisen" },
      { id: "n13", name: "The Rumbling", anime: "Attack on Titan" },
    ],
  },
];

const stats = [
  { icon: Users, value: "50K+", label: "Community Members" },
  { icon: Trophy, value: "24", label: "Award Categories" },
  { icon: TrendingUp, value: "100K+", label: "Votes Cast" },
  { icon: Star, value: "4.9", label: "Community Rating" },
];

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-dark-light" />
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-gold/30 rounded-full"
              initial={{ 
                x: `${Math.random() * 100}%`, 
                y: `${Math.random() * 100}%`,
                opacity: 0 
              }}
              animate={{ 
                y: [null, "-10%"],
                opacity: [0, 1, 0],
              }}
              transition={{ 
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[50%] h-[80%] hidden lg:block">
          <Hero3D />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-8"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-gold">
                2026 Awards Now Open
              </span>
            </motion.div>

            <h1
              ref={titleRef}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="text-white">Celebrate the</span>
              <br />
              <span className="text-gold-gradient text-shadow-gold">
                Best of Anime
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed"
            >
              Join India&apos;s largest anime community in honoring the most 
              exceptional anime, characters, and moments of the year. 
              Your vote matters!
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <AnimatedButton to="/vote" variant="primary" size="lg">
                Cast Your Vote
              </AnimatedButton>
              <AnimatedButton 
                to="/categories" 
                variant="outline" 
                size="lg"
                icon={<ChevronRight className="w-5 h-5" />}
              >
                Explore Categories
              </AnimatedButton>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-2">
                    <stat.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-gold">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-gold/30 flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-gold" />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6"
            >
              <Trophy className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-gold">Award Categories</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              What&apos;s <span className="text-gold-gradient">Up for Grabs</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60 max-w-2xl mx-auto"
            >
              From Best Anime to Fan Favorite Character, explore all the categories 
              and make your voice heard in the ultimate celebration of anime excellence.
            </motion.p>
          </div>

          <CategoryCarousel 
            categories={sampleCategories}
            onVote={(id) => window.location.href = `/vote?category=${id}`}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <AnimatedButton 
              to="/categories" 
              variant="secondary"
              icon={<ChevronRight className="w-5 h-5" />}
            >
              View All Categories
            </AnimatedButton>
          </motion.div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-light to-dark" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6"
              >
                <Calendar className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-gold">How It Works</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white mb-6"
              >
                Cast Your Vote in{" "}
                <span className="text-gold-gradient">3 Easy Steps</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-white/60 mb-10"
              >
                Participating in the AnimeAwards is simple. Sign up, browse the 
                categories, and vote for your favorites. Every vote counts!
              </motion.p>

              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: "Sign Up",
                    description: "Create your account using email or social login",
                  },
                  {
                    step: "02",
                    title: "Browse Categories",
                    description: "Explore all award categories and nominees",
                  },
                  {
                    step: "03",
                    title: "Cast Your Vote",
                    description: "Vote for your favorites - one vote per category",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex gap-4 group"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <span className="text-lg font-bold text-gold">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-gold transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/60 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-10"
              >
                <AnimatedButton to="/vote" variant="primary" size="lg">
                  Start Voting Now
                </AnimatedButton>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-48 h-48 rounded-full border-2 border-dashed border-gold/30 flex items-center justify-center"
                >
                  <Trophy className="w-24 h-24 text-gold" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-10 left-10 w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center"
                >
                  <Star className="w-8 h-8 text-gold" />
                </motion.div>
                
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute bottom-10 right-10 w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center"
                >
                  <Sparkles className="w-10 h-10 text-gold" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-12 rounded-3xl bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
            </div>

            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Make Your Voice Heard?
              </h2>
              <p className="text-white/60 mb-8 max-w-xl mx-auto">
                Join thousands of anime fans across India in celebrating the best 
                of anime. Cast your votes now!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <AnimatedButton to="/vote" variant="primary" size="lg">
                  Start Voting
                </AnimatedButton>
                <AnimatedButton to="/results" variant="secondary" size="lg">
                  View Results
                </AnimatedButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Home;
