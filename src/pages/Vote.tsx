import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trophy, 
  Check, 
  Lock, 
  User, 
  Mail, 
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedButton from "@/components/AnimatedButton";
import { toast } from "sonner";

const sampleCategories = [
  {
    id: "1",
    name: "Anime of the Year",
    description: "The most outstanding anime that captured our hearts this year",
    nominees: [
      { id: "n1", name: "Attack on Titan", anime: "Attack on Titan", imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400" },
      { id: "n2", name: "Jujutsu Kaisen", anime: "Jujutsu Kaisen", imageUrl: "https://images.unsplash.com/photo-1541562232579-512a21360020?w=400" },
      { id: "n3", name: "Demon Slayer", anime: "Demon Slayer", imageUrl: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400" },
      { id: "n4", name: "Chainsaw Man", anime: "Chainsaw Man", imageUrl: "https://images.unsplash.com/photo-1633613286848-e6f43bbafb8d?w=400" },
    ],
  },
  {
    id: "2",
    name: "Best Protagonist",
    description: "The character who carried their story with unmatched charisma",
    nominees: [
      { id: "n5", name: "Eren Yeager", anime: "Attack on Titan", imageUrl: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400" },
      { id: "n6", name: "Gojo Satoru", anime: "Jujutsu Kaisen", imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400" },
      { id: "n7", name: "Tanjiro Kamado", anime: "Demon Slayer", imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400" },
    ],
  },
];

interface NomineeCardProps {
  nominee: {
    id: string;
    name: string;
    anime?: string;
    imageUrl?: string;
  };
  isSelected: boolean;
  onSelect: () => void;
}

const NomineeCard = ({ nominee, isSelected, onSelect }: NomineeCardProps) => (
  <motion.button
    onClick={onSelect}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`relative w-full text-left rounded-2xl overflow-hidden transition-all duration-300 ${
      isSelected
        ? "ring-2 ring-gold ring-offset-2 ring-offset-dark"
        : "hover:ring-1 hover:ring-gold/50"
    }`}
  >
    <div className="relative aspect-[4/3]">
      {nominee.imageUrl ? (
        <img
          src={nominee.imageUrl}
          alt={nominee.name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
          <Trophy className="w-16 h-16 text-gold/40" />
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
      
      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold flex items-center justify-center"
          >
            <Check className="w-5 h-5 text-dark" />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-lg font-bold text-white mb-1">{nominee.name}</h3>
        {nominee.anime && (
          <p className="text-sm text-gold/80">{nominee.anime}</p>
        )}
      </div>
    </div>
  </motion.button>
);

const Vote = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  
  const [currentStep, setCurrentStep] = useState(initialCategory ? 
    sampleCategories.findIndex(c => c.id === initialCategory) : 0
  );
  const [selectedNominee, setSelectedNominee] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [votedCategories, setVotedCategories] = useState<string[]>([]);

  const activeCategory = sampleCategories[currentStep] || sampleCategories[0];

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (email && password) {
        setIsAuthenticated(true);
        toast.success(isLoginMode ? "Welcome back!" : "Account created successfully!");
      }
      setLoading(false);
    }, 1000);
  };

  const handleVote = async () => {
    if (!activeCategory || !selectedNominee) return;
    
    setLoading(true);
    setTimeout(() => {
      setVotedCategories(prev => [...prev, activeCategory.id]);
      setSelectedNominee(null);
      toast.success("Vote submitted successfully!");
      setLoading(false);
    }, 1000);
  };

  const nextStep = () => {
    if (currentStep < sampleCategories.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedNominee(null);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setSelectedNominee(null);
    }
  };

  const hasVotedForCategory = (categoryId: string) => {
    return votedCategories.includes(categoryId);
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-dark">
        <Navbar />
        
        <section className="pt-32 pb-16 min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-gold" />
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {isLoginMode ? "Welcome Back" : "Join the Community"}
              </h1>
              <p className="text-white/60">
                {isLoginMode 
                  ? "Sign in to cast your votes" 
                  : "Create an account to start voting"}
              </p>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onSubmit={handleAuth}
              className="space-y-4"
            >
              {!isLoginMode && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                  <input
                    type="text"
                    placeholder="Display Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-light border border-gold/20 text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                  />
                </div>
              )}
              
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-light border border-gold/20 text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                />
              </div>
              
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-light border border-gold/20 text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                />
              </div>

              <AnimatedButton
                type="submit"
                variant="primary"
                className="w-full"
                loading={loading}
              >
                {isLoginMode ? "Sign In" : "Create Account"}
              </AnimatedButton>
            </motion.form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mt-6 text-white/60"
            >
              {isLoginMode ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLoginMode(!isLoginMode)}
                className="text-gold hover:underline"
              >
                {isLoginMode ? "Sign up" : "Sign in"}
              </button>
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 p-4 rounded-xl bg-gold/5 border border-gold/20"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div className="text-sm text-white/60">
                  <p className="text-gold font-medium mb-1">Demo Mode</p>
                  <p>Enter any email and password to continue.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dark">
      <Navbar isAuthenticated user={{ displayName: displayName || "User" }} />

      <div className="fixed top-20 left-0 right-0 z-40 bg-dark/90 backdrop-blur-xl border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/60">
                Category {currentStep + 1} of {sampleCategories.length}
              </span>
              <div className="flex gap-1">
                {sampleCategories.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-8 h-1 rounded-full transition-colors ${
                      idx <= currentStep ? "bg-gold" : "bg-gold/20"
                    }`}
                  />
                ))}
              </div>
            </div>
            
            {hasVotedForCategory(activeCategory?.id || "") && (
              <div className="flex items-center gap-2 text-gold">
                <Check className="w-4 h-4" />
                <span className="text-sm">Already voted</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="pt-40 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-4">
              <Trophy className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-gold">
                {activeCategory.name}
              </span>
            </div>
            <p className="text-white/60 max-w-xl mx-auto">
              {activeCategory.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {activeCategory.nominees.map((nominee) => (
              <NomineeCard
                key={nominee.id}
                nominee={nominee}
                isSelected={selectedNominee === nominee.id}
                onSelect={() => setSelectedNominee(nominee.id)}
              />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <AnimatedButton
              onClick={prevStep}
              variant="secondary"
              disabled={currentStep === 0}
              icon={<ChevronLeft className="w-5 h-5" />}
              iconPosition="left"
            >
              Previous
            </AnimatedButton>
            
            <AnimatedButton
              onClick={handleVote}
              variant="primary"
              disabled={!selectedNominee || loading}
              loading={loading}
              icon={<Sparkles className="w-5 h-5" />}
            >
              {hasVotedForCategory(activeCategory.id) 
                ? "Update Vote" 
                : "Submit Vote"}
            </AnimatedButton>
            
            <AnimatedButton
              onClick={nextStep}
              variant="secondary"
              disabled={currentStep === sampleCategories.length - 1}
              icon={<ChevronRight className="w-5 h-5" />}
            >
              Next
            </AnimatedButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Vote;
