import { motion } from "framer-motion";
import { 
  Trophy, 
  Users, 
  Heart, 
  Target, 
  Sparkles,
  MessageCircle,
  Youtube,
  Gamepad2,
  ExternalLink
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedButton from "@/components/AnimatedButton";

const values = [
  {
    icon: Users,
    title: "Community First",
    description: "Built by the community, for the community. Every voice matters in the AnimeAwards.",
  },
  {
    icon: Target,
    title: "Transparency",
    description: "Open and honest voting process with real-time results you can trust.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Created by anime lovers who understand what makes these stories special.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    description: "Celebrating the very best of anime across all genres and styles.",
  },
];

const communityLinks = [
  {
    name: "r/AnimeIndian",
    description: "Join our Reddit community",
    icon: MessageCircle,
    href: "https://reddit.com/r/AnimeIndian",
    color: "bg-orange-500",
  },
  {
    name: "YouTube",
    description: "Watch award highlights",
    icon: Youtube,
    href: "https://youtube.com/@AnimeIndian",
    color: "bg-red-600",
  },
  {
    name: "Discord",
    description: "Chat with fellow otakus",
    icon: Gamepad2,
    href: "https://discord.gg/animeindian",
    color: "bg-indigo-500",
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-light to-dark" />
        
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
              <Heart className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-gold">About Us</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Celebrating Anime,{" "}
              <span className="text-gold-gradient">the Indian Way</span>
            </h1>
            
            <p className="text-white/60 text-lg leading-relaxed">
              AnimeAward is India&apos;s premier community-driven anime awards, 
              bringing together otakus from across the nation to celebrate the 
              stories, characters, and moments that touched our hearts.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our <span className="text-gold-gradient">Mission</span>
              </h2>
              <div className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  Born from the vibrant r/AnimeIndian community, AnimeAward was 
                  created to give Indian anime fans a platform to celebrate their 
                  passion and have their voices heard.
                </p>
                <p>
                  We believe that anime transcends borders and languages, creating 
                  connections that bring people together. Our awards recognize not 
                  just popular choices, but the shows and characters that truly 
                  resonated with our community.
                </p>
                <p>
                  From blockbuster hits to hidden gems, from shonen epics to 
                  slice-of-life comfort shows - every genre, every style, and 
                  every story deserves to be celebrated.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-gold/5" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="w-48 h-48 rounded-full border-2 border-dashed border-gold/30 flex items-center justify-center"
                  >
                    <Trophy className="w-24 h-24 text-gold" />
                  </motion.div>
                </div>
                
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-gold text-dark font-bold"
                >
                  Est. 2024
                </motion.div>
                
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-dark border border-gold text-gold font-medium"
                >
                  50K+ Members
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative bg-gradient-to-b from-dark to-dark-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="text-gold-gradient">Values</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              The principles that guide everything we do at AnimeAward
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold/20 transition-colors">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-white/60 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Join Our <span className="text-gold-gradient">Community</span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Connect with fellow anime enthusiasts across India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {communityLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl ${link.color} flex items-center justify-center mb-4`}>
                  <link.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors">
                    {link.name}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-white/40 group-hover:text-gold transition-colors" />
                </div>
                <p className="text-white/60 text-sm">{link.description}</p>
              </motion.a>
            ))}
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
                <AnimatedButton 
                  href="https://reddit.com/r/AnimeIndian" 
                  variant="secondary" 
                  size="lg"
                >
                  Join Community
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

export default About;
