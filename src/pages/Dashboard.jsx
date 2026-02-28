import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Truck, Plus, MapPin, Package, Pencil, Trash2, LogOut, FileText } from 'lucide-react'
import { useAuth, getAds, saveAds } from '../context/AuthContext'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [ads, setAds] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    setAds(getAds().filter((ad) => ad.userId === user.id))
  }, [user, navigate])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const deleteAd = (id) => {
    if (confirm('Удалить объявление?')) {
      const updated = getAds().filter((ad) => ad.id !== id)
      saveAds(updated)
      setAds(updated.filter((ad) => ad.userId === user.id))
    }
  }

  if (!user) return null

  const initials = (user.name || user.email || 'U').slice(0, 2).toUpperCase()

  return (
    <div className="min-h-screen bg-[#08080f] pt-24 pb-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Личный кабинет</h1>
              <p className="text-white/60 text-sm">{user.name || user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/ads/new"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold hover:scale-105 transition-transform btn-glow min-h-[44px]"
            >
              <Plus className="w-5 h-5" />
              Разместить объявление
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/20 text-white/80 hover:text-white hover:bg-white/10 transition-colors min-h-[44px]"
            >
              <LogOut className="w-4 h-4" />
              Выйти
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4">
            <p className="text-white/60 text-sm">Мои объявления</p>
            <p className="text-2xl font-bold text-white mt-1">{ads.length}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4">
            <p className="text-white/60 text-sm">Ищу перевозку</p>
            <p className="text-2xl font-bold text-white mt-1">{ads.filter((a) => a.type === 'search').length}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4">
            <p className="text-white/60 text-sm">Предлагаю</p>
            <p className="text-2xl font-bold text-white mt-1">{ads.filter((a) => a.type === 'offer').length}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 col-span-2 sm:col-span-1">
            <Link to="/ads" className="flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium">
              <FileText className="w-5 h-5" />
              Все объявления
            </Link>
          </div>
        </div>

        {/* My ads */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Мои объявления</h2>
          {ads.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-12 text-center">
              <Package className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <p className="text-white/60 mb-4">У вас пока нет объявлений</p>
              <Link
                to="/ads/new"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold hover:scale-105 transition-transform"
              >
                <Plus className="w-5 h-5" />
                Создать первое объявление
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {ads.map((ad) => (
                <div
                  key={ad.id}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 hover:border-white/20 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            ad.type === 'search' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
                          }`}
                        >
                          {ad.type === 'search' ? 'Ищу перевозку' : 'Предлагаю перевозку'}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-white/80 text-sm mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-amber-400" />
                          {ad.fromCity} → {ad.toCity}
                        </span>
                        {ad.weight && <span>{ad.weight} кг</span>}
                        {ad.volume && <span>{ad.volume} м³</span>}
                      </div>
                      {ad.description && <p className="text-white/60 text-sm line-clamp-2">{ad.description}</p>}
                      {ad.price && <p className="text-amber-400 font-semibold mt-2">{ad.price.toLocaleString('ru')} ₽</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/ads/edit/${ad.id}`}
                        className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                      >
                        <Pencil className="w-5 h-5 text-white/80" />
                      </Link>
                      <button
                        onClick={() => deleteAd(ad.id)}
                        className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
