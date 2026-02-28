import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MapPin, Package, Phone, Calendar } from 'lucide-react'
import { getAds } from '../context/AuthContext'

export default function AdDetail() {
  const { id } = useParams()
  const [ad, setAd] = useState(null)

  useEffect(() => {
    const ads = getAds()
    setAd(ads.find((a) => a.id === id))
  }, [id])

  if (!ad) {
    return (
      <div className="min-h-screen bg-[#08080f] pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/60 mb-4">Объявление не найдено</p>
          <Link to="/ads" className="text-amber-400 hover:text-amber-300 font-medium">
            Вернуться к списку
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#08080f] pt-24 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/ads" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8">
          ← Назад к объявлениям
        </Link>

        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
          <div className="p-6 sm:p-8">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
                ad.type === 'search' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
              }`}
            >
              {ad.type === 'search' ? 'Ищу перевозку' : 'Предлагаю перевозку'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              {ad.fromCity} → {ad.toCity}
            </h1>
            {ad.description && <p className="text-white/80 text-lg leading-relaxed mb-6">{ad.description}</p>}

            <div className="space-y-4 mb-8">
              {ad.weight && (
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-amber-400" />
                  <span className="text-white/80">Вес: {ad.weight} кг</span>
                </div>
              )}
              {ad.volume && (
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-amber-400" />
                  <span className="text-white/80">Объём: {ad.volume} м³</span>
                </div>
              )}
              {ad.date && (
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-amber-400" />
                  <span className="text-white/80">Дата: {ad.date}</span>
                </div>
              )}
              {ad.price && (
                <p className="text-2xl font-bold text-amber-400">{ad.price.toLocaleString('ru')} ₽</p>
              )}
            </div>

            {ad.contactPhone && (
              <a
                href={`tel:${ad.contactPhone.replace(/\D/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold hover:scale-105 transition-transform min-h-[44px]"
              >
                <Phone className="w-5 h-5" />
                {ad.contactPhone}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
