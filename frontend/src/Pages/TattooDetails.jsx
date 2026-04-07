import React, { useContext, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../Context/shopContext";

const TattooDetails = () => {
  const { id } = useParams();
  const { tattoos, currency } = useContext(ShopContext);

  const tattoo = useMemo(
    () => tattoos.find((item) => String(item._id) === String(id)),
    [tattoos, id]
  );

  const images = useMemo(() => {
    if (!tattoo) return [];
    return Array.isArray(tattoo.image) ? tattoo.image : [tattoo.image];
  }, [tattoo]);

  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  useEffect(() => {
    setActiveImage(images[0] || "");
  }, [images]);

  if (!tattoo) {
    return (
      <div className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-12">
        <div className="max-w-7xl mx-auto border border-yellow-500/20 rounded-2xl bg-[#0a0a0a] p-8 sm:p-10 text-center">
          <h2 className="text-white text-2xl font-bold">Tattoo Not Found</h2>
          <p className="text-gray-400 mt-3">
            This tattoo is unavailable or may have been removed.
          </p>
        </div>
      </div>
    );
  }

  const details = [
    { label: "Style", value: tattoo.style },
    { label: "Size", value: tattoo.size },
    { label: "Placement", value: tattoo.placement },
    { label: "Availability", value: tattoo.availability },
    {
      label: "Tags",
      value: Array.isArray(tattoo.tags) ? tattoo.tags.join(", ") : tattoo.tags,
    },
  ].filter((item) => item.value);

  return (
    <section className="bg-black min-h-screen px-6 sm:px-8 lg:px-16 py-5">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div>
          <div className="relative overflow-hidden rounded-2xl border border-yellow-500/20 bg-[#0a0a0a]">
            <img
              src={activeImage || images[0]}
              alt={tattoo.name || tattoo.title}
              className="w-full h-[360px] sm:h-[440px] lg:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
          </div>

          {images.length > 1 && (
            <div className="mt-4 flex justify-center gap-3 overflow-x-auto pb-1">
              {images.map((image, index) => {
                const isActive = image === activeImage;
                return (
                  <button
                    key={`${tattoo._id}-thumb-${index}`}
                    onClick={() => setActiveImage(image)}
                    className={`flex-shrink-0 rounded-lg overflow-hidden border transition-all duration-300 ${
                      isActive
                        ? "border-yellow-500"
                        : "border-yellow-500/20 hover:border-yellow-500/60"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${tattoo.name || tattoo.title} preview ${index + 1}`}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-[#0a0a0a] border border-yellow-500/20 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_30px_rgba(234,179,8,0.05)]">
          <p className="text-yellow-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em]">
            {tattoo.category}
          </p>

          <h1 className="text-white text-3xl sm:text-4xl font-bold mt-3 leading-tight">
            {tattoo.name || tattoo.title}
          </h1>

          <p className="text-yellow-400 text-xl sm:text-2xl font-semibold mt-4">
            {currency} {tattoo.price}
          </p>

          <p className="text-gray-300 leading-7 mt-6">{tattoo.description}</p>

          {details.length > 0 && (
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              {details.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4">
                  <span className="text-gray-400 text-sm uppercase tracking-wide">
                    {item.label}
                  </span>
                  <span className="text-white text-sm sm:text-base text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TattooDetails;
