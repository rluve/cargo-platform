import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Package, Search, Truck } from 'lucide-react'
import { getAds } from '../context/AuthContext'

export default function AdsList() {
  const [ads, setAds] = useState([])
  const [filter, setFilter] = useState('all') // all | search | offer

  useEffect(() => {
    let list = getAds()
    if (filter === 'search') list = list.filter((a) => a.type === 'search')
    if (filter === 'offer') list = list.filter((a) => a.type === 'offer')
    setAds(list)
  }, [filter])

  return (
    <div className="min-h-screen bg-[#08080f] pt-24 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Объявления</h1>
          <p className="text-white/60">Найдите перевозчика или разместите свой груз</p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all min-h-[44px] ${
              filter === 'all'
                ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white'
                : 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10'
            }`}
          >
            Все
          </button>
          <button
            onClick={() => setFilter('search')}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all min-h-[44px] flex items-center gap-2 ${
              filter === 'search'
                ? 'bg-amber-500/30 text-amber-400 border border-amber-500/50'
                : 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4" />
            Ищу перевозку
          </button>
          <button
            onClick={() => setFilter('offer')}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all min-h-[44px] flex items-center gap-2 ${
              filter === 'offer'
                ? 'bg-cyan-500/30 text-cyan-400 border border-cyan-500/50'
                : 'bg-white/5 border border-white/10 text-white/80 hover:bg-white/10'
            }`}
          >
            <Truck className="w-4 h-4" />
            Предлагаю перевозку
          </button>
        </div>

        {/* Ads grid */}
        {ads.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-16 text-center">
            <Package className="w-20 h-20 text-white/30 mx-auto mb-4" />
            <p className="text-white/60 text-lg mb-4">Объявлений пока нет</p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold hover:scale-105 transition-transform"
            >
              Зарегистрироваться и разместить первое
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ads.map((ad) => (
              <Link
                key={ad.id}
                to={`/ads/${ad.id}`}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/10 transition-all group"
              >
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-4 ${
                    ad.type === 'search' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
                  }`}
                >
                  {ad.type === 'search' ? 'Ищу перевозку' : 'Предлагаю перевозку'}
                </span>
                <div className="flex items-center gap-2 text-white font-medium mb-2">
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  {ad.fromCity} → {ad.toCity}
                </div>
                {ad.description && <p className="text-white/60 text-sm line-clamp-2 mb-4">{ad.description}</p>}
                <div className="flex flex-wrap gap-3 text-white/50 text-sm">
                  {ad.weight && <span>{ad.weight} кг</span>}
                  {ad.volume && <span>{ad.volume} м³</span>}
                </div>
                {ad.price && (
                  <p className="text-amber-400 font-semibold mt-4 group-hover:text-amber-300 transition-colors">
                    {ad.price.toLocaleString('ru')} ₽
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
