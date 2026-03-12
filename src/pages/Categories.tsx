import { useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";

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
  {
    id: "5",
    name: "Best Animation",
    description: "Visual excellence that took our breath away",
    imageUrl: "https://images.unsplash.com/photo-1633613286848-e6f43bbafb8d?w=800",
    nominees: [
      { id: "n14", name: "Demon Slayer", anime: "Demon Slayer" },
      { id: "n15", name: "Jujutsu Kaisen", anime: "Jujutsu Kaisen" },
      { id: "n16", name: "Violet Evergarden", anime: "Violet Evergarden" },
    ],
  },
  {
    id: "6",
    name: "Best Supporting Character",
    description: "The side character who stole the show",
    imageUrl: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=800",
    nominees: [
      { id: "n17", name: "Levi Ackerman", anime: "Attack on Titan" },
      { id: "n18", name: "Megumi Fushiguro", anime: "Jujutsu Kaisen" },
      { id: "n19", name: "Zenitsu Agatsuma", anime: "Demon Slayer" },
    ],
  },
];

const Categories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredCategories = sampleCategories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              <span className="text-sm font-medium text-gold">All Categories</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Award <span className="text-gold-gradient">Categories</span>
            </h1>
            
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Explore all the categories and discover the incredible nominees 
              competing for this year&apos;s AnimeAwards.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold/50" />
              <input
                type="text"
                placeholder="Search categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-light border border-gold/20 text-white placeholder:text-white/40 focus:border-gold focus:outline-none transition-colors"
              />
            </div>
            
            <div className="flex items-center gap-2 text-white/60">
              <span>{filteredCategories.length} categories</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCategories.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CategoryCard
                    {...category}
                    onVote={(id) => window.location.href = `/vote?category=${id}`}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Trophy className="w-16 h-16 text-gold/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No categories found
              </h3>
              <p className="text-white/60">
                Try adjusting your search query
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Categories;
