import { motion } from "framer-motion";
import { Trophy, Users, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import AnimatedButton from "./AnimatedButton";

interface Nominee {
  id: string;
  name: string;
  anime?: string;
  imageUrl?: string;
}

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  nominees: Nominee[];
  onVote?: (categoryId: string) => void;
  hasVoted?: boolean;
  className?: string;
}

const CategoryCard = ({
  id,
  name,
  description,
  imageUrl,
  nominees,
  onVote,
  hasVoted = false,
  className,
}: CategoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "bg-gradient-to-br from-white/5 to-white/[0.02]",
        "border border-white/10 hover:border-gold/30",
        "backdrop-blur-xl",
        "transition-all duration-500",
        className
      )}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-gold/5" />
      </div>

      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent z-10" />
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
            <Trophy className="w-16 h-16 text-gold/40" />
          </div>
        )}
        
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-dark/80 backdrop-blur-sm border border-gold/20">
          <Users className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs font-medium text-gold">
            {nominees.length} Nominees
          </span>
        </div>
      </div>

      <div className="relative p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors duration-300">
          {name}
        </h3>
        <p className="text-white/60 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center gap-2 mb-6">
          <div className="flex -space-x-2">
            {nominees.slice(0, 4).map((nominee, index) => (
              <div
                key={nominee.id}
                className="w-8 h-8 rounded-full border-2 border-dark bg-gold/20 flex items-center justify-center overflow-hidden"
                style={{ zIndex: 4 - index }}
              >
                {nominee.imageUrl ? (
                  <img
                    src={nominee.imageUrl}
                    alt={nominee.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-gold">
                    {nominee.name.charAt(0)}
                  </span>
                )}
              </div>
            ))}
          </div>
          {nominees.length > 4 && (
            <span className="text-xs text-white/40">
              +{nominees.length - 4} more
            </span>
          )}
        </div>

        <AnimatedButton
          onClick={() => onVote?.(id)}
          variant={hasVoted ? "secondary" : "primary"}
          size="sm"
          className="w-full"
          icon={<ChevronRight className="w-4 h-4" />}
        >
          {hasVoted ? "Change Vote" : "Vote Now"}
        </AnimatedButton>
      </div>

      <div className="absolute top-0 left-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute top-4 left-4 w-8 h-px bg-gradient-to-r from-gold to-transparent" />
        <div className="absolute top-4 left-4 w-px h-8 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </motion.div>
  );
};

export default CategoryCard;
