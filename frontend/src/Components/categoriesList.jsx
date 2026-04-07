import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../Context/shopContext";
import Title from "./Title";

const CategoriesList = () => {
  const { categories_list } = useContext(ShopContext);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    const maxScrollLeft = element.scrollWidth - element.clientWidth;
    const threshold = 2;

    setCanScrollLeft(element.scrollLeft > threshold);
    setCanScrollRight(element.scrollLeft < maxScrollLeft - threshold);
  }, []);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    updateScrollState();

    const handleScroll = () => updateScrollState();
    element.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      element.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, categories_list.length]);

  const handleHorizontalScroll = (direction) => {
    if (!scrollRef.current) return;

    const scrollAmount = Math.floor(scrollRef.current.clientWidth * 0.75);
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-black py-12 sm:py-16 px-0 sm:px-0">
      <div className="max-w-7xl mx-auto">
        <div className="px-6 sm:px-8 lg:px-16 mb-6 sm:mb-8">
          <Title subTitle="Browse by Area" title="Shop Categories" />
        </div>

        <div className="slider-group group relative px-6 sm:px-8 lg:px-16">
          {canScrollLeft && (
            <button
              type="button"
              onClick={() => handleHorizontalScroll("left")}
              aria-label="Scroll categories left"
              className="absolute left-2 sm:left-3 lg:left-8 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-yellow-500/70 bg-black/90 text-yellow-500 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 hover:bg-yellow-500 hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}

          {canScrollRight && (
            <button
              type="button"
              onClick={() => handleHorizontalScroll("right")}
              aria-label="Scroll categories right"
              className="absolute right-2 sm:right-3 lg:right-8 top-1/2 -translate-y-1/2 z-20 h-10 w-10 sm:h-11 sm:w-11 rounded-full border border-yellow-500/70 bg-black/90 text-yellow-500 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 hover:bg-yellow-500 hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          )}

          {canScrollLeft && (
            <div className="pointer-events-none absolute inset-y-0 left-6 sm:left-8 lg:left-16 w-16 sm:w-20 z-10 transition-opacity duration-300 bg-gradient-to-r from-black via-black/85 to-transparent" />
          )}
          {canScrollRight && (
            <div className="pointer-events-none absolute inset-y-0 right-6 sm:right-8 lg:right-16 w-16 sm:w-20 z-10 transition-opacity duration-300 bg-gradient-to-l from-black via-black/85 to-transparent" />
          )}

          <div
            ref={scrollRef}
            className="overflow-x-auto overflow-y-visible scroll-smooth py-2 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex flex-nowrap gap-4 min-w-max pr-1">
            {categories_list.map((category) => (
              <Link
                key={category.category}
                to={`/myWorks?category=${encodeURIComponent(category.category)}`}
                className="group/card shrink-0 w-[120px] sm:w-[138px] lg:w-[150px]"
              >
                <div className="h-full rounded-2xl border border-yellow-500/20 bg-[#0a0a0a] p-2.5 shadow-[0_0_0_1px_rgba(255,215,0,0.04)] transition-all duration-300 hover:scale-[1.015] hover:border-yellow-500/70 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black aspect-[4/5]">
                    <img
                      src={category.image}
                      alt={category.category}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                  </div>

                  <div className="pt-3 text-center">
                    <h3 className="mt-1 text-sm sm:text-base font-semibold text-white group-hover/card:text-yellow-500 transition-colors duration-300">
                      {category.category}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoriesList;