import React, { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../Context/shopContext'
import Title from './Title'

const PremiumTats = () => {
  const { premiumTats, currency } = useContext(ShopContext)

  const loopItems = useMemo(() => {
    if (!premiumTats?.length) return []
    return [...premiumTats, ...premiumTats]
  }, [premiumTats])

  return (
    <section className="bg-black px-6 sm:px-8 lg:px-16 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <Title
            subTitle="Our Premium Collection"
            title="Exclusive Tattoo Designs"
          />
        </div>

        <div className="premium-marquee group relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-black to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-black to-transparent z-20" />

          <div className="premium-marquee-track">
            {loopItems.map((tattoo, index) => {
              const imageSrc = Array.isArray(tattoo.image) ? tattoo.image[0] : tattoo.image

              return (
                <Link
                  to={`/tattoo/${tattoo._id}`}
                  key={`${tattoo._id}-${index}`}
                  className="w-[270px] sm:w-[300px] lg:w-[300px] flex-shrink-0 bg-[#0a0a0a] border border-yellow-500/20 rounded-2xl overflow-hidden shadow-[0_0_26px_rgba(234,179,8,0.06)] block"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={imageSrc}
                      alt={tattoo.name}
                      className="w-full h-56 sm:h-60 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <span className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm border border-yellow-500/60 text-yellow-400 text-xs font-semibold px-3 py-1.5 rounded-lg">
                      {currency} {tattoo.price}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="text-white text-base sm:text-lg font-semibold leading-snug">
                      {tattoo.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed min-h-10">
                      {tattoo.description}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
      <div className="mt-16 flex justify-center">
        <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-yellow-500 to-transparent shadow-[0_0_10px_rgba(234,179,8,0.6)]"></div>
      </div>
    </section>
    
  )
}

export default PremiumTats