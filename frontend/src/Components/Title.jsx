import React from "react";

const Title = ({ subTitle, title, center = false }) => {
  return (
    <div className={`${center ? "text-center mx-auto" : "text-left"} max-w-3xl`}>
      
      {/* Top small yellow label */}
      {subTitle && (
        <p className="text-yellow-500 text-sm sm:text-base font-semibold uppercase tracking-[0.18em] mb-1">
          ✦ {subTitle}
        </p>
      )}

      {/* Main title */}
      {title && (
        <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
          {title}
        </h2>
      )}
    </div>
  );
};

export default Title;