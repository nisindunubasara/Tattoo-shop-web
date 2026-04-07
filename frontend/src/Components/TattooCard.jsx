import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../Context/shopContext";

const TattooCard = ({ tattoo }) => {

  const { currency } = useContext(ShopContext);
  const imageSrc = Array.isArray(tattoo.image) ? tattoo.image[0] : tattoo.image;
  const tattooName = tattoo.name || tattoo.title;

  return (
    <Link
      to={`/tattoo/${tattoo._id}`}
      className="group flex flex-col h-full bg-[#0a0a0a] border border-yellow-500/20 hover:border-yellow-500 transition-all duration-300 overflow-hidden rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.05)] hover:shadow-[0_0_40px_rgba(234,179,8,0.12)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden flex-shrink-0">
        <img
          src={imageSrc}
          alt={tattooName}
          className="w-full h-72 sm:h-70 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>

        {/* Category badge */}
        <span className="absolute top-4 left-4 bg-yellow-500 text-black text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
          {tattoo.category}
        </span>

        {/* Price badge */}
        <span className="absolute bottom-4 right-4 z-20 text-yellow-400 text-xs sm:text-lg font-semibold px-3 py-1.5 rounded-lg ">
          {currency} {tattoo.price}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow gap-4">
        {/* Title and description */}
        <div>
          <h3 className="text-white text-xl sm:text-2xl font-bold group-hover:text-yellow-500 transition-colors duration-300">
            {tattooName}
          </h3>
          <p className="text-gray-400 text-sm mt-2 leading-relaxed line-clamp-2">
            {tattoo.description}
          </p>
        </div>

        {/* Spacer to push bottom section to bottom */}
        <div className="flex-grow"></div>

        {/* Info row */}
        <div className="flex items-center justify-between text-sm text-gray-300 border-t border-white/10 pt-4">
          <span>{tattoo.style || "Custom"}</span>
          <span className="text-yellow-500 font-medium">{tattoo.size || tattoo.placement || "Design"}</span>
        </div>

        {/* View Details button */}
        <div className="inline-block w-full text-center border border-yellow-500 text-yellow-500 py-3 font-semibold uppercase tracking-wider group-hover:bg-yellow-500 group-hover:text-black transition-all duration-300 rounded-lg">
          View Details
        </div>
      </div>
    </Link>
  );
};

export default TattooCard;