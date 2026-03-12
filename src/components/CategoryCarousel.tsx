import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import CategoryCard from "./CategoryCard";

interface Nominee {
  id: string;
  name: string;
  anime?: string;
  imageUrl?: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  nominees: Nominee[];
}

interface CategoryCarouselProps {
  categories: Category[];
  onVote?: (categoryId: string) => void;
  votedCategories?: string[];
  className?: string;
}

const CategoryCarousel = ({
  categories,
  onVote,
  votedCategories = [],
  className,
}: CategoryCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollability();
    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScrollability);
      return () => container.removeEventListener("scroll", checkScrollability);
    }
  }, [categories]);

  const scroll = (direction: "left" | "right") => {
    if (containerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft =
        containerRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);
      
      containerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  if (categories.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-white/50">No categories available</p>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      <div className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 hidden md:block">
        <motion.button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          whileHover={{ scale: canScrollLeft ? 1.1 : 1 }}
          whileTap={{ scale: canScrollLeft ? 0.95 : 1 }}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center",
            "bg-dark/90 backdrop-blur-xl border border-gold/30",
            "text-gold transition-all duration-300",
            !canScrollLeft && "opacity-30 cursor-not-allowed"
          )}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
      </div>

      <div className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 hidden md:block">
        <motion.button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          whileHover={{ scale: canScrollRight ? 1.1 : 1 }}
          whileTap={{ scale: canScrollRight ? 0.95 : 1 }}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center",
            "bg-dark/90 backdrop-blur-xl border border-gold/30",
            "text-gold transition-all duration-300",
            !canScrollRight && "opacity-30 cursor-not-allowed"
          )}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>

      <div
        ref={containerRef}
        className={cn(
          "flex gap-6 overflow-x-auto pb-4 px-4 -mx-4",
          "snap-x snap-mandatory",
          "scrollbar-hide"
        )}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-shrink-0 w-[320px] md:w-[380px] snap-start"
          >
            <CategoryCard
              {...category}
              onVote={onVote}
              hasVoted={votedCategories.includes(category.id)}
            />
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="w-2 h-2 rounded-full bg-gold/30"
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryCarousel;
