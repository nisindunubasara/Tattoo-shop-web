import React, { useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../Context/shopContext'
import Title from './Title'

const LatestInk = () => {
  const { tattoos, currency } = useContext(ShopContext)

  const latestTattoos = useMemo(() => {
    if (!tattoos?.length) return []
    return [...tattoos].slice(-9).reverse()
  }, [tattoos])

  return (
    <section className="bg-black px-6 sm:px-8 lg:px-16 py-14 sm:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <Title subTitle="Recent Additions" title="Latest Ink" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {latestTattoos.map((tattoo) => {
            const imageSrc = Array.isArray(tattoo.image) ? tattoo.image[0] : tattoo.image

            return (
              <Link
                to={`/tattoo/${tattoo._id}`}
                key={tattoo._id}
                className="group block bg-[#0a0a0a] border border-yellow-500/20 hover:border-yellow-500 transition-all duration-300 rounded-2xl overflow-hidden shadow-[0_0_26px_rgba(234,179,8,0.06)] hover:shadow-[0_0_36px_rgba(234,179,8,0.12)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={tattoo.name}
                    className="w-full h-60 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                  <span className="absolute top-3 left-3 bg-yellow-500 text-black text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {tattoo.category}
                  </span>

                  <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-sm border border-yellow-500/60 text-yellow-400 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg">
                    {currency} {tattoo.price}
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <h3 className="text-white text-lg font-semibold leading-snug group-hover:text-yellow-500 transition-colors duration-300">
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

        <div className="mt-8 sm:mt-10 flex justify-end">
          <Link
            to="/myWorks"
            className="inline-flex items-center justify-center px-6 sm:px-7 py-2.5 sm:py-3 border border-yellow-500 text-yellow-500 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] rounded-lg hover:bg-yellow-500 hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(234,179,8,0.08)]"
          >
            View All Collection
          </Link>
        </div>
      </div>
    </section>
  )
}

export default LatestInk