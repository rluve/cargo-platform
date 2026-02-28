import { useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { Truck, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[#08080f]">
      <style>{`
        .btn-glow:hover { box-shadow: 0 0 30px rgba(245,158,11,0.4), 0 0 60px rgba(6,182,212,0.2); }
      `}</style>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#08080f]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white">LogiFlow</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/ads" className="text-white/80 hover:text-white transition-colors text-sm font-medium">
                Объявления
              </Link>
              {user ? (
                <>
                  <Link to="/cabinet" className="text-white/80 hover:text-white transition-colors text-sm font-medium">
                    Личный кабинет
                  </Link>
                  <Link to="/ads/new" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-sm hover:scale-105 transition-transform btn-glow min-h-[44px] flex items-center">
                    Разместить
                  </Link>
                  <button onClick={handleLogout} className="px-4 py-2.5 rounded-xl border border-white/20 text-white/70 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium min-h-[44px]">
                    Выйти
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-white/80 hover:text-white transition-colors text-sm font-medium">
                    Войти
                  </Link>
                  <Link to="/register" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-sm hover:scale-105 transition-transform btn-glow min-h-[44px] flex items-center">
                    Регистрация
                  </Link>
                </>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-white/10 text-white">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#08080f]/95 backdrop-blur-xl p-4 space-y-2">
            <Link to="/ads" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white/80 hover:text-white">
              Объявления
            </Link>
            {user ? (
              <>
                <Link to="/cabinet" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white/80 hover:text-white">
                  Личный кабинет
                </Link>
                <Link to="/ads/new" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-amber-400 font-semibold">
                  Разместить объявление
                </Link>
                <button onClick={handleLogout} className="block w-full text-left py-3 text-white/80 hover:text-white">
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white/80 hover:text-white">
                  Войти
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-amber-400 font-semibold">
                  Регистрация
                </Link>
              </>
            )}
          </div>
        )}
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
