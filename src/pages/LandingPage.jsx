import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Truck,
  Shield,
  Zap,
  MapPin,
  Phone,
  Star,
  Check,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { href: '#features', label: 'Преимущества' },
  { href: '#how-it-works', label: 'Как это работает' },
  { href: '#testimonials', label: 'Отзывы' },
  { href: '#pricing', label: 'Цены' },
  { href: '#faq', label: 'FAQ' },
]

const features = [
  { icon: Truck, title: 'Быстрая доставка', desc: 'Грузы по России за 1–5 дней. Собственный автопарк и партнёрская сеть.' },
  { icon: Shield, title: 'Страхование', desc: '100% страховка груза. Защита на любом этапе перевозки.' },
  { icon: Zap, title: 'Онлайн-отслеживание', desc: 'GPS-трекинг в реальном времени. Точное время прибытия.' },
  { icon: MapPin, title: 'По всей России', desc: 'Доставка в любой регион. 500+ городов и населённых пунктов.' },
]

const stats = [
  { value: 15000, suffix: '+', label: 'Доставок в месяц' },
  { value: 98, suffix: '%', label: 'Довольных клиентов' },
  { value: 500, suffix: '+', label: 'Городов покрытия' },
  { value: 24, suffix: 'ч', label: 'Поддержка 24/7' },
]

const steps = [
  { icon: Phone, title: 'Оставьте заявку', desc: 'Опишите груз, маршрут и сроки — мы рассчитаем стоимость за 15 минут.' },
  { icon: Truck, title: 'Мы заберём груз', desc: 'Бесплатный выезд по Москве и МО. Упаковка и погрузка.' },
  { icon: MapPin, title: 'Получите груз', desc: 'Доставка до двери. Подъём на этаж. Подпись акта приёма.' },
]

const testimonials = [
  { name: 'Алексей Петров', role: 'CEO, СтройМастер', quote: 'Перевозим стройматериалы еженедельно. LogiFlow — единственная компания, которая всегда в срок. Рекомендую!', rating: 5, initials: 'АП', color: 'from-amber-500 to-orange-600' },
  { name: 'Мария Иванова', role: 'Логист, РетейлГрупп', quote: 'Онлайн-трекинг экономит часы работы. Видим где груз в любой момент. Профессиональный сервис.', rating: 5, initials: 'МИ', color: 'from-cyan-500 to-teal-600' },
  { name: 'Дмитрий Козлов', role: 'Владелец интернет-магазина', quote: 'Доставка по России от 2 дней. Клиенты довольны, возвращаются снова. Отличное соотношение цена-качество.', rating: 5, initials: 'ДК', color: 'from-violet-500 to-purple-600' },
]

const pricingPlans = [
  { name: 'Базовый', price: 2990, desc: 'Для малого бизнеса', features: ['До 100 кг', '1 груз в месяц', 'Email поддержка', 'Базовый трекинг'], popular: false },
  { name: 'Про', price: 8990, desc: 'Для растущих компаний', features: ['До 1 тонны', 'До 10 грузов/мес', 'Приоритетная поддержка', 'GPS трекинг', 'Страхование', 'Скидка 10%'], popular: true },
  { name: 'Энтерпрайз', price: null, priceText: 'По запросу', desc: 'Корпоративные решения', features: ['Без ограничений', 'Персональный менеджер', 'API интеграция', 'Выделенная поддержка', 'Кастомные маршруты'], popular: false },
]

const faqs = [
  { q: 'Как рассчитать стоимость доставки?', a: 'Оставьте заявку на сайте или позвоните нам. Мы рассчитаем точную стоимость за 15 минут на основе веса, объёма, маршрута и срочности.' },
  { q: 'Страхуете ли вы груз?', a: 'Да, все грузы автоматически страхуются на полную стоимость. Тариф Про включает расширенное страхование без доплат.' },
  { q: 'Можно ли отследить груз в пути?', a: 'Да. Каждый клиент получает ссылку для отслеживания. В тарифе Про — GPS-трекинг в реальном времени.' },
  { q: 'Работаете ли вы с физлицами?', a: 'Да. Мы обслуживаем и физических, и юридических лиц. Оплата картой, наличными или по счёту для ИП/ООО.' },
  { q: 'Есть ли доставка за пределы России?', a: 'Сейчас работаем по РФ и СНГ. Международные перевозки планируем запустить в 2025 году.' },
]

const footerLinks = {
  Услуги: ['Грузоперевозки', 'Срочная доставка', 'Междугородние', 'Страхование'],
  Компания: ['О нас', 'Карьера', 'Партнёрам', 'Контакты'],
  Поддержка: ['Помощь', 'Отследить груз', 'Документы', 'FAQ'],
  Юридическое: ['Политика', 'Условия', 'Оферта', 'Данные'],
}

function useIntersectionObserver(threshold = 0.1) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true)
    }, { threshold })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, isVisible]
}

function AnimatedCounter({ value, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [ref, isVisible] = useIntersectionObserver(0.3)
  useEffect(() => {
    if (!isVisible) return
    const steps = 60
    const increment = value / steps
    let current = 0
    const stepDuration = duration / steps
    const timer = setInterval(() => {
      current += 1
      if (current >= steps) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.round(increment * current))
      }
    }, stepDuration)
    return () => clearInterval(timer)
  }, [isVisible, value, duration])
  return <span ref={ref}>{count.toLocaleString('ru')}{suffix}</span>
}

function AccordionItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
      <button onClick={onClick} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/5 min-h-[44px]">
        <span className="font-medium text-white/90">{question}</span>
        <ChevronDown className={`w-5 h-5 text-amber-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: isOpen ? '500px' : '0', opacity: isOpen ? 1 : 0 }}>
        <p className="px-6 pb-5 text-white/70 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  )
}

function Section({ id, title, subtitle, children }) {
  const [ref, isVisible] = useIntersectionObserver(0.15)
  return (
    <section id={id} ref={ref} className={`py-24 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{title}</h2>
          <p className="mt-2 text-white/60">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

function FeatureCard({ icon: Icon, title, desc, delay }) {
  const [ref, isVisible] = useIntersectionObserver(0.2)
  return (
    <div ref={ref} className={`rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all duration-500 hover:card-glow ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${delay * 100}ms` }}>
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-amber-400" />
      </div>
      <h3 className="font-semibold text-lg text-white">{title}</h3>
      <p className="mt-2 text-white/60 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

export default function LandingPage() {
  const { user } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [yearlyPricing, setYearlyPricing] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#08080f] text-white">
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-30px) scale(1.05)} 66%{transform:translate(-20px,20px) scale(0.95)} }
        @keyframes floatSlow { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-40px,-20px)} }
        @keyframes pulse-glow { 0%,100%{opacity:0.4;filter:blur(80px)} 50%{opacity:0.6;filter:blur(100px)} }
        @keyframes grid-pulse { 0%,100%{opacity:0.03} 50%{opacity:0.08} }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in-up-delay-1 { animation: fadeInUp 0.8s ease-out 0.2s forwards; opacity: 0; }
        .animate-fade-in-up-delay-2 { animation: fadeInUp 0.8s ease-out 0.4s forwards; opacity: 0; }
        .animate-fade-in-up-delay-3 { animation: fadeInUp 0.8s ease-out 0.6s forwards; opacity: 0; }
        .animate-float { animation: float 20s ease-in-out infinite; }
        .animate-float-slow { animation: floatSlow 25s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 8s ease-in-out infinite; }
        .animate-grid-pulse { animation: grid-pulse 4s ease-in-out infinite; }
        .gradient-text { background: linear-gradient(135deg,#f59e0b 0%,#06b6d4 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .btn-glow:hover { box-shadow: 0 0 30px rgba(245,158,11,0.4), 0 0 60px rgba(6,182,212,0.2); }
        .card-glow:hover { box-shadow: 0 0 40px rgba(245,158,11,0.15), 0 0 80px rgba(6,182,212,0.1); transform: scale(1.03) translateY(-4px); }
      `}</style>

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#08080f]/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl">LogiFlow</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-white/80 hover:text-white transition-colors text-sm font-medium">
                  {link.label}
                </a>
              ))}
              <Link to="/ads" className="text-white/80 hover:text-white transition-colors text-sm font-medium">
                Объявления
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <Link to="/cabinet" className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-sm hover:scale-105 transition-transform btn-glow">
                  Личный кабинет
                </Link>
              ) : (
                <>
                  <Link to="/login" className="px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium">
                    Войти
                  </Link>
                  <Link to="/register" className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-sm hover:scale-105 transition-transform btn-glow">
                    Регистрация
                  </Link>
                </>
              )}
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-white/10">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#08080f]/95 backdrop-blur-xl animate-fade-in-up">
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white/80 hover:text-white">
                  {link.label}
                </a>
              ))}
              <Link to="/ads" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-white/80 hover:text-white">
                Объявления
              </Link>
              {user ? (
                <Link to="/cabinet" onClick={() => setMobileMenuOpen(false)} className="block py-3 text-amber-400 font-semibold">
                  Личный кабинет
                </Link>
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
          </div>
        )}
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-[120px] animate-float animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px] animate-float-slow animate-pulse-glow" />
        <div className="absolute inset-0 opacity-30 animate-grid-pulse" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in-up">
            <span className="gradient-text">Грузоперевозки</span>
            <br />
            <span className="text-white">без головной боли</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/70 max-w-2xl mx-auto animate-fade-in-up-delay-1">
            Доставка по России за 1–5 дней. Размещайте объявления, находите перевозчиков и грузы.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up-delay-2">
            <Link to={user ? '/ads/new' : '/register'} className="min-h-[44px] px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold text-lg hover:scale-105 transition-transform btn-glow flex items-center justify-center">
              {user ? 'Разместить объявление' : 'Начать бесплатно'}
            </Link>
            <Link to="/ads" className="min-h-[44px] px-8 py-4 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center">
              Смотреть объявления
            </Link>
          </div>
        </div>
      </section>

      <Section id="features" title="Почему выбирают нас" subtitle="Всё для комфортной логистики">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.1} />)}
        </div>
      </Section>

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-white/60 text-sm sm:text-base">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section id="how-it-works" title="Как это работает" subtitle="3 простых шага">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-amber-500/20">{i + 1}</div>
              {i < steps.length - 1 && <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px bg-gradient-to-r from-amber-500/40 to-cyan-500/40" />}
              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 w-full max-w-sm mx-auto">
                <div className="inline-flex p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-cyan-500/20 mb-3">
                  <step.icon className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-semibold text-lg text-white">{step.title}</h3>
                <p className="text-white/60 text-sm mt-2 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="testimonials" title="Отзывы клиентов" subtitle="Что говорят о нас">
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((t, i) => (
            <div key={i} className="flex-shrink-0 w-[320px] sm:w-[360px] snap-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all duration-300 hover:card-glow">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-white text-sm`}>{t.initials}</div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-white/50 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="pricing" title="Тарифы" subtitle="Выберите подходящий план">
        <div className="flex justify-center mb-8">
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/10">
            <button onClick={() => setYearlyPricing(false)} className={`px-6 py-2.5 rounded-lg text-sm font-medium min-h-[44px] transition-all ${!yearlyPricing ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white' : 'text-white/70 hover:text-white'}`}>Месяц</button>
            <button onClick={() => setYearlyPricing(true)} className={`px-6 py-2.5 rounded-lg text-sm font-medium min-h-[44px] transition-all flex items-center gap-2 ${yearlyPricing ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white' : 'text-white/70 hover:text-white'}`}>Год <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded">-20%</span></button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <div key={i} className={`rounded-2xl border p-6 transition-all duration-300 ${plan.popular ? 'border-amber-500/50 bg-white/10 backdrop-blur-sm scale-105 md:scale-110 z-10' : 'border-white/10 bg-white/5 backdrop-blur-sm hover:card-glow'}`}>
              {plan.popular && <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-cyan-500 text-white text-xs font-semibold mb-4">Популярный</span>}
              <h3 className="font-bold text-xl">{plan.name}</h3>
              <p className="text-white/60 text-sm mt-1">{plan.desc}</p>
              <div className="mt-4">
                {plan.price !== null ? <span className="text-3xl font-bold">{yearlyPricing ? Math.round(plan.price * 0.8 * 12) : plan.price}<span className="text-lg font-normal text-white/60"> ₽/{yearlyPricing ? 'год' : 'мес'}</span></span> : <span className="text-2xl font-bold">{plan.priceText}</span>}
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f, j) => <li key={j} className="flex items-center gap-2 text-sm text-white/80"><Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />{f}</li>)}
              </ul>
              <button className={`mt-8 w-full py-3 rounded-xl font-semibold min-h-[44px] transition-all ${plan.popular ? 'bg-gradient-to-r from-amber-500 to-cyan-500 text-white hover:scale-105 btn-glow' : 'border border-white/20 hover:bg-white/10'}`}>Выбрать</button>
            </div>
          ))}
        </div>
      </Section>

      <Section id="faq" title="Частые вопросы" subtitle="Ответы на популярные вопросы">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {faqs.map((faq, i) => <AccordionItem key={i} question={faq.q} answer={faq.a} isOpen={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} />)}
        </div>
      </Section>

      <section id="cta" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/30 via-cyan-600/30 to-amber-600/30" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Начните размещать объявления</h2>
          <p className="mt-4 text-white/80">Зарегистрируйтесь бесплатно и находите перевозчиков или грузы</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-cyan-500 text-white font-semibold hover:scale-105 transition-transform btn-glow min-h-[44px] flex items-center justify-center">
              Регистрация
            </Link>
            <Link to="/ads" className="px-8 py-4 rounded-xl border border-white/30 text-white font-medium hover:bg-white/10 transition-all min-h-[44px] flex items-center justify-center">
              Объявления
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center"><Truck className="w-6 h-6 text-white" /></div>
                <span className="font-bold text-xl">LogiFlow</span>
              </Link>
              <p className="mt-4 text-white/60 text-sm">Надёжные грузоперевозки по России. Маркетплейс грузов и перевозчиков.</p>
            </div>
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white/90 mb-4">{title}</h4>
                <ul className="space-y-2">
                  {links.map((link, i) => <li key={i}><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">{link}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">© 2025 LogiFlow. Все права защищены.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
