import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Truck } from 'lucide-react'
import { useAuth, getAds, saveAds } from '../context/AuthContext'

export default function CreateAd() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const [type, setType] = useState('search')
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [weight, setWeight] = useState('')
  const [volume, setVolume] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [date, setDate] = useState('')
  const [contactPhone, setContactPhone] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    if (isEdit) {
      const ads = getAds()
      const ad = ads.find((a) => a.id === id && a.userId === user.id)
      if (ad) {
        setType(ad.type)
        setFromCity(ad.fromCity || '')
        setToCity(ad.toCity || '')
        setWeight(String(ad.weight || ''))
        setVolume(String(ad.volume || ''))
        setDescription(ad.description || '')
        setPrice(String(ad.price || ''))
        setDate(ad.date || '')
        setContactPhone(ad.contactPhone || '')
      } else {
        navigate('/cabinet')
      }
    }
  }, [user, navigate, id, isEdit])

  const handleSubmit = (e) => {
    e.preventDefault()
    const ads = getAds()
    const adData = {
      type,
      fromCity: fromCity.trim(),
      toCity: toCity.trim(),
      weight: weight ? parseInt(weight, 10) : null,
      volume: volume ? parseFloat(volume) : null,
      description: description.trim(),
      price: price ? parseInt(price, 10) : null,
      date: date.trim() || null,
      contactPhone: contactPhone.trim(),
      userId: user.id,
    }

    if (isEdit) {
      const index = ads.findIndex((a) => a.id === id)
      if (index >= 0) {
        ads[index] = { ...ads[index], ...adData }
        saveAds(ads)
      }
    } else {
      adData.id = Date.now().toString()
      adData.createdAt = new Date().toISOString()
      ads.push(adData)
      saveAds(ads)
    }
    navigate('/cabinet')
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-[#08080f] pt-24 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/cabinet" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8">
          ← Назад в кабинет
        </Link>

        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">
              {isEdit ? 'Редактировать объявление' : 'Разместить объявление'}
            </h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Тип объявления</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setType('search')}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all min-h-[44px] ${
                    type === 'search'
                      ? 'bg-amber-500/30 text-amber-400 border border-amber-500/50'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  Ищу перевозку
                </button>
                <button
                  type="button"
                  onClick={() => setType('offer')}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all min-h-[44px] ${
                    type === 'offer'
                      ? 'bg-cyan-500/30 text-cyan-400 border border-cyan-500/50'
                      : 'bg-white/5 border border-white/10 text-white/60 hover:border-white/20'
                  }`}
                >
                  Предлагаю перевозку
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Откуда (город)</label>
                <input
                  type="text"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="Москва"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Куда (город)</label>
                <input
                  type="text"
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="Санкт-Петербург"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Вес (кг)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  min="1"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Объём (м³)</label>
                <input
                  type="number"
                  step="0.1"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  min="0"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Описание</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
                placeholder="Опишите груз, требования к перевозке..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Цена (₽)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  min="0"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="15000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Дата загрузки</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  placeholder="25.12.2025"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Телефон для связи</label>
              <input
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-lg hover:scale-[1.02] transition-transform btn-glow min-h-[44px]"
            >
              {isEdit ? 'Сохранить изменения' : 'Опубликовать объявление'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
