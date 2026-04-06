/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Phone, 
  Rocket, 
  CheckCircle2, 
  Mail, 
  MessageCircle, 
  Share2, 
  Globe, 
  ChevronDown 
} from 'lucide-react';
import { NAV_LINKS, SERVICES, PORTFOLIO, PRICING, FAQS } from './constants';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-primary/30 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/70 backdrop-blur-xl py-4 shadow-2xl shadow-blue-900/20' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter"
          >
            Adopter
          </motion.div>
          
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                className="text-on-surface-variant hover:text-white transition-colors font-medium text-sm tracking-tight"
              >
                {link.label}
              </a>
            ))}
          </div>

          <motion.button 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary hover:bg-primary-container text-background font-bold px-6 py-2.5 rounded-full text-sm transition-all shadow-lg shadow-primary/20"
          >
            프로젝트 문의
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold text-primary-container tracking-widest uppercase">Digital Architect</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1]"
          >
            사업의 핵심,<br />
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
              온라인 홍보를 포기하지 마세요.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed font-medium"
          >
            웹사이트 제작, 홍보, 사장님은 사업에만 집중하세요.<br className="hidden md:block" />
            Adopter가 비즈니스의 성장을 설계합니다.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <button className="w-full md:w-auto px-10 py-5 primary-gradient text-background font-black text-lg rounded-full shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
              무료 상담 신청
            </button>
            <button className="w-full md:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold text-lg rounded-full backdrop-blur-md transition-all border border-white/10 flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              전화 문의
            </button>
          </motion.div>

          {/* Hero Visual Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-24 relative max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 md:col-span-8 h-64 md:h-80 glass rounded-3xl relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" 
                  alt="Dashboard Preview"
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="col-span-12 md:col-span-4 h-64 md:h-80 glass rounded-3xl flex items-center justify-center p-8">
                <div className="text-left w-full">
                  <Rocket className="w-12 h-12 text-primary mb-6" />
                  <div className="text-4xl font-black text-white mb-1">98%</div>
                  <div className="text-sm text-on-surface-variant font-bold tracking-widest uppercase">평균 매출 상승</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-surface-container-low">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">성장을 위한 통합 솔루션</h2>
            <p className="text-on-surface-variant text-lg md:text-xl font-medium">기획부터 개발, 그리고 마케팅까지 한 번에 해결합니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <motion.div 
                key={service.id}
                whileHover={{ y: -5 }}
                className={`${service.span} ${service.color} rounded-3xl p-10 flex flex-col justify-between min-h-[320px] relative overflow-hidden group`}
              >
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${service.color === 'primary-gradient' ? 'bg-white/20' : 'bg-primary/10'}`}>
                    <service.icon className={`w-7 h-7 ${service.color === 'primary-gradient' ? 'text-white' : 'text-primary'}`} />
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 ${service.color === 'primary-gradient' ? 'text-white' : 'text-white'}`}>
                    {service.title}
                  </h3>
                  <p className={`leading-relaxed font-medium ${service.color === 'primary-gradient' ? 'text-white/80' : 'text-on-surface-variant'}`}>
                    {service.description}
                  </p>
                </div>

                {service.tags && (
                  <div className="mt-8 flex gap-2 relative z-10">
                    {service.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-on-surface-variant font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {service.showRank && (
                  <div className="absolute bottom-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                    <span className="text-8xl font-black text-primary">#1</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-32 bg-surface">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">최신 성공 사례</h2>
              <p className="text-on-surface-variant text-lg font-medium">Adopter와 함께 성장한 파트너사들의 결과물입니다.</p>
            </div>
            <button className="group flex items-center gap-2 text-primary font-black text-lg">
              전체 포트폴리오 보기
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PORTFOLIO.map((item) => (
              <motion.div 
                key={item.title}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="rounded-[2rem] overflow-hidden mb-8 aspect-video relative ambient-shadow">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                    <span className="bg-white/10 backdrop-blur-md text-white px-6 py-2 rounded-full text-sm font-bold border border-white/10">
                      {item.category}
                    </span>
                  </div>
                </div>
                <h4 className="text-3xl font-black text-white mb-3">{item.title}</h4>
                <p className="text-on-surface-variant text-lg font-medium">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-surface-container-low">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">합리적인 플랜</h2>
            <p className="text-on-surface-variant text-lg md:text-xl font-medium">비즈니스 규모에 맞는 최적의 옵션을 선택하세요.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {PRICING.map((plan) => (
              <motion.div 
                key={plan.name}
                whileHover={{ y: -10 }}
                className={`relative p-10 rounded-[2.5rem] flex flex-col ${plan.popular ? 'bg-surface-container-high border-2 border-primary/30 scale-105 z-10' : 'bg-surface-container'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-background text-xs font-black px-6 py-1.5 rounded-full tracking-widest uppercase">
                    Most Popular
                  </div>
                )}
                <div className="mb-10">
                  <h4 className="text-xl font-bold text-white mb-4">{plan.name}</h4>
                  <div className="text-4xl font-black text-white mb-4">{plan.price}</div>
                  <p className="text-on-surface-variant text-sm font-medium leading-relaxed">{plan.description}</p>
                </div>
                <ul className="space-y-5 mb-12 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-medium text-on-surface-variant">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${plan.popular ? 'primary-gradient text-background shadow-xl shadow-primary/20' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                  {plan.buttonText}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 bg-surface">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-black text-white mb-16 text-center tracking-tight">자주 묻는 질문</h2>
          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={index}
                className="bg-surface-container rounded-3xl overflow-hidden transition-all duration-300"
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-8 flex justify-between items-center text-left group"
                >
                  <h5 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{faq.question}</h5>
                  <ChevronDown className={`w-6 h-6 text-on-surface-variant transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8"
                    >
                      <p className="text-on-surface-variant leading-relaxed font-medium">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-surface-container-low relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto glass rounded-[3rem] p-8 md:p-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tight">간편 무료 상담 신청</h2>
                <p className="text-on-surface-variant text-lg mb-12 leading-relaxed font-medium">
                  어떤 솔루션이 적합할지 고민되시나요?<br />
                  전문가가 직접 비즈니스를 분석하여 24시간 내에 연락드립니다.
                </p>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Email</div>
                      <div className="text-xl font-bold text-white">contact@adopter.co.kr</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">KakaoTalk</div>
                      <div className="text-xl font-bold text-white">@Adopter</div>
                    </div>
                  </div>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest ml-1">이름 / 업체명</label>
                  <input 
                    type="text" 
                    className="w-full bg-surface-container-high border-none rounded-2xl p-5 text-white placeholder:text-on-surface-variant/30 focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="성함을 입력해주세요"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest ml-1">연락처</label>
                  <input 
                    type="tel" 
                    className="w-full bg-surface-container-high border-none rounded-2xl p-5 text-white placeholder:text-on-surface-variant/30 focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="010-0000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest ml-1">희망 솔루션</label>
                  <select className="w-full bg-surface-container-high border-none rounded-2xl p-5 text-white focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer">
                    <option>기본형 패키지</option>
                    <option>실속형 패키지</option>
                    <option>고급형 커스텀</option>
                    <option>기타 문의</option>
                  </select>
                </div>
                <button className="w-full py-6 primary-gradient text-background font-black text-xl rounded-2xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all mt-4">
                  무료 상담 신청하기
                </button>
                <p className="text-[10px] text-center text-on-surface-variant/60 mt-4 italic">
                  개인정보처리방침에 동의하시는 경우에만 신청 가능합니다.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
            <div className="max-w-xs">
              <div className="text-2xl font-black tracking-tighter mb-6">Adopter</div>
              <p className="text-on-surface-variant font-medium leading-relaxed">
                최고의 기술력과 감각적인 디자인으로 고객님의 비즈니스 성공을 함께합니다.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-20">
              <div className="flex flex-col gap-4">
                <span className="text-sm font-black text-white uppercase tracking-widest mb-2">Company</span>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-medium">회사 정보</a>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-medium">개인정보처리방침</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm font-black text-white uppercase tracking-widest mb-2">Legal</span>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-medium">이용약관</a>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors font-medium">고객센터</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm font-black text-white uppercase tracking-widest mb-2">Social</span>
                <div className="flex gap-4">
                  <Share2 className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
                  <Globe className="w-5 h-5 text-on-surface-variant hover:text-primary cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-on-surface-variant text-sm font-medium">© 2024 Adopter. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="text-on-surface-variant/40 text-xs font-bold tracking-widest uppercase">Precision Digital Architecture</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Kakao Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-8 right-8 z-[100]"
      >
        <button className="bg-accent text-background w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95 group relative">
          <MessageCircle className="w-8 h-8 fill-current" />
          <div className="absolute right-full mr-4 px-4 py-2 bg-white rounded-xl text-sm font-black text-background whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
            카톡 1:1 상담
          </div>
        </button>
      </motion.div>
    </div>
  );
}
