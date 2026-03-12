import { motion } from "framer-motion";
import { Trophy, TrendingUp, Users, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

const sampleResults = [
  {
    categoryId: "1",
    categoryName: "Anime of the Year",
    totalVotes: 15420,
    nominees: [
      { id: "n1", name: "Attack on Titan", anime: "Attack on Titan", voteCount: 5234, percentage: 34 },
      { id: "n2", name: "Jujutsu Kaisen", anime: "Jujutsu Kaisen", voteCount: 4891, percentage: 32 },
      { id: "n3", name: "Demon Slayer", anime: "Demon Slayer", voteCount: 3245, percentage: 21 },
      { id: "n4", name: "Chainsaw Man", anime: "Chainsaw Man", voteCount: 2050, percentage: 13 },
    ],
  },
  {
    categoryId: "2",
    categoryName: "Best Protagonist",
    totalVotes: 12890,
    nominees: [
      { id: "n5", name: "Eren Yeager", anime: "Attack on Titan", voteCount: 4512, percentage: 35 },
      { id: "n6", name: "Gojo Satoru", anime: "Jujutsu Kaisen", voteCount: 4123, percentage: 32 },
      { id: "n7", name: "Tanjiro Kamado", anime: "Demon Slayer", voteCount: 4255, percentage: 33 },
    ],
  },
  {
    categoryId: "3",
    categoryName: "Best Antagonist",
    totalVotes: 9876,
    nominees: [
      { id: "n8", name: "Mahito", anime: "Jujutsu Kaisen", voteCount: 3456, percentage: 35 },
      { id: "n9", name: "Muzan Kibutsuji", anime: "Demon Slayer", voteCount: 3234, percentage: 33 },
      { id: "n10", name: "Zeke Yeager", anime: "Attack on Titan", voteCount: 3186, percentage: 32 },
    ],
  },
];

interface ResultBarProps {
  nominee: {
    name: string;
    anime?: string;
    voteCount: number;
    percentage: number;
    imageUrl?: string;
  };
  rank: number;
  isWinner: boolean;
}

const ResultBar = ({ nominee, rank, isWinner }: ResultBarProps) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className={cn(
      "relative p-4 rounded-xl mb-3 transition-all",
      isWinner 
        ? "bg-gradient-to-r from-gold/20 to-gold/5 border border-gold/30" 
        : "bg-white/5 border border-white/10 hover:border-gold/20"
    )}
  >
    <div className="flex items-center gap-4">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0",
        rank === 1 
          ? "bg-gold text-dark" 
          : rank === 2 
            ? "bg-gray-400 text-dark" 
            : rank === 3 
              ? "bg-amber-700 text-white"
              : "bg-white/10 text-white/60"
      )}>
        {rank === 1 ? <Crown className="w-5 h-5" /> : rank}
      </div>

      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gold/10 flex-shrink-0">
        {nominee.imageUrl ? (
          <img
            src={nominee.imageUrl}
            alt={nominee.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Trophy className="w-6 h-6 text-gold/40" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-white truncate">{nominee.name}</h4>
          {isWinner && (
            <span className="px-2 py-0.5 rounded-full bg-gold/20 text-gold text-xs font-medium">
              Winner
            </span>
          )}
        </div>
        {nominee.anime && (
          <p className="text-sm text-white/50 truncate">{nominee.anime}</p>
        )}
      </div>

      <div className="text-right flex-shrink-0">
        <div className="text-lg font-bold text-gold">{nominee.percentage}%</div>
        <div className="text-xs text-white/50">{nominee.voteCount.toLocaleString()} votes</div>
      </div>
    </div>

    <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${nominee.percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className={cn(
          "h-full rounded-full",
          isWinner 
            ? "bg-gradient-to-r from-gold to-gold-light" 
            : "bg-gradient-to-r from-gold/50 to-gold/30"
        )}
      />
    </div>
  </motion.div>
);

interface CategoryResultsProps {
  category: {
    categoryId: string;
    categoryName: string;
    totalVotes: number;
    nominees: Array<{
      id: string;
      name: string;
      anime?: string;
      voteCount: number;
      percentage: number;
      imageUrl?: string;
    }>;
  };
  index: number;
}

const CategoryResults = ({ category, index }: CategoryResultsProps) => {
  const sortedNominees = [...category.nominees].sort((a, b) => b.voteCount - a.voteCount);
  const winner = sortedNominees[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{category.categoryName}</h3>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {category.totalVotes.toLocaleString()} votes
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {category.nominees.length} nominees
            </span>
          </div>
        </div>
        
        {winner && (
          <div className="text-right hidden sm:block">
            <div className="text-sm text-white/60 mb-1">Leading</div>
            <div className="text-gold font-semibold">{winner.name}</div>
          </div>
        )}
      </div>

      <div>
        {sortedNominees.map((nominee, idx) => (
          <ResultBar
            key={nominee.id}
            nominee={nominee}
            rank={idx + 1}
            isWinner={idx === 0}
          />
        ))}
      </div>
    </motion.div>
  );
};

const Results = () => {
  const totalVotes = sampleResults.reduce((acc, cat) => acc + cat.totalVotes, 0);
  const totalCategories = sampleResults.length;

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-light to-dark" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/30 mb-6">
              <Trophy className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-gold">Live Results</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Award <span className="text-gold-gradient">Results</span>
            </h1>
            
            <p className="text-white/60 max-w-2xl mx-auto text-lg mb-10">
              See who&apos;s leading in each category. Results update in real-time 
              as votes come in from across the community.
            </p>

            <div className="flex flex-wrap justify-center gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gold mb-1">
                  {totalVotes.toLocaleString()}
                </div>
                <div className="text-sm text-white/60">Total Votes</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gold mb-1">
                  {totalCategories}
                </div>
                <div className="text-sm text-white/60">Categories</div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-gold mb-1">50K+</div>
                <div className="text-sm text-white/60">Voters</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {sampleResults.map((category, index) => (
              <CategoryResults
                key={category.categoryId}
                category={category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-8 border-t border-gold/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 text-white/60">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span>Results update in real-time</span>
          </div>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
};

export default Results;
