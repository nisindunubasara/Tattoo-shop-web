import React, { useContext, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ShopContext } from "../Context/shopContext";
import TattooCard from "../Components/TattooCard";
import Title from "../Components/Title";

const Menu = () => {
  const { tattoos, search } = useContext(ShopContext);
  const [searchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 30;

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(tattoos.map((tattoo) => tattoo.category))];
    return ["All", ...uniqueCategories];
  }, [tattoos]);

  const filteredTattoos = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return tattoos.filter((tattoo) => {
      const matchesCategory =
        selectedCategory === "All" || tattoo.category === selectedCategory;
      const matchesSearch =
        normalizedSearch === "" ||
        tattoo.name.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [tattoos, selectedCategory, search]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(filteredTattoos.length / itemsPerPage));
  }, [filteredTattoos.length]);

  const currentTattoos = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredTattoos.slice(startIndex, endIndex);
  }, [filteredTattoos, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    const categoryFromQuery = searchParams.get("category") || "All";
    setSelectedCategory(categoryFromQuery);
    setShowFilters(Boolean(searchParams.get("category")));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [searchParams]);

  return (
    <div className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="flex items-start justify-between gap-4">
            <Title
              subTitle="Our Tattoo Collection"
              title="Explore Our Works"
            />

            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className="mt-1 inline-flex items-center justify-center px-4 sm:px-5 py-2.5 border border-yellow-500 text-yellow-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] rounded-lg hover:bg-yellow-500 hover:text-black transition-all duration-300"
            >
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>

          {showFilters && (
            <div className="mt-6 overflow-x-auto pb-2">
              <div className="flex items-center justify-center gap-3 min-w-max mx-auto w-max">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;

                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap transition-all duration-300 ${
                        isActive
                          ? "bg-yellow-500 text-black border-yellow-500"
                          : "bg-[#0a0a0a] text-yellow-500 border-yellow-500/50 hover:bg-yellow-500 hover:text-black"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentTattoos.map((tattoo) => (
            <TattooCard key={tattoo._id} tattoo={tattoo} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            const isActive = page === currentPage;

            return (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`min-w-10 px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-300 ${
                  isActive
                    ? "bg-yellow-500 text-black border-yellow-500"
                    : "bg-black text-yellow-500 border-yellow-500/60 hover:bg-yellow-500 hover:text-black"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Menu;