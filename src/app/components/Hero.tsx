import { useEffect, useState, useRef } from 'react';

function CountUp({ value, suffix = '', duration = 1200 }: { value: number; suffix?: string; duration?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{n.toLocaleString()}{suffix}</>;
}

const headlines = [
  {
    top: '좋은 상담사가 오래 일할 수 있는',
    bottom: '환경을 만듭니다',
    sub: ['마주 앉은 내담자에게 온전히 몰입할 수 있도록', '밍글과 함께 상담의 본질에만 집중하는 일상을 시작해보세요.'],
  },
  {
    top: '상담은 더 깊게',
    bottom: '운영은 더 가볍게',
    sub: ['예약 확인, 서류 준비, 일정 조율', '다른 곳에서 새고 있는 시간을 돌려 드립니다.'],
  },
];

export function Hero() {
  const [hIdx, setHIdx] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const id = setInterval(() => {
      setIsTransitioning(true);
      timeoutRef.current = setTimeout(() => {
        setHIdx((p) => (p + 1) % headlines.length);
        setIsTransitioning(false);
      }, 400);
    }, 7000);
    return () => {
      clearInterval(id);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);
  const headline = headlines[hIdx];

  const stats: { value: React.ReactNode; label: string }[] = [
    { value: '무료', label: '핵심 관리 기능' },
    { value: '안전', label: '암호화된 데이터' },
    { value: <CountUp value={20000} suffix="+" />, label: '누적 이용자' },
  ];

  return (
    <section className="pt-48 pb-32 px-6">
      <div className="max-w-[1180px] mx-auto text-center">
        <div className="overflow-hidden mb-8">
          <h1
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
            className={`tracking-tight text-5xl md:text-[64px] leading-[1.4] text-white transition-all duration-500 ease-out ${
              isTransitioning ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            <span className="font-extralight">{headline.top}</span><br />{headline.bottom}
          </h1>
        </div>
        <div className="overflow-hidden mb-16">
          <p
            className={`text-white max-w-3xl mx-auto text-lg md:text-xl transition-all duration-500 ease-out delay-100 ${
              isTransitioning ? 'translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
            }`}
          >
            {headline.sub[0]}<br />
            {headline.sub[1]}
          </p>
        </div>
        <div className="flex justify-center gap-2 mb-16">
          {headlines.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setHIdx(i);
                  setIsTransitioning(false);
                }, 400);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === hIdx ? 'w-8 bg-white' : 'w-2.5 bg-white/50'
              }`}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-[#152042]/20 py-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="mb-1 text-[32px] font-bold text-[#152042]">{s.value}</div>
              <div className="text-[#152042]/60 text-[16px]">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="https://minglv2.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#152042] text-white px-8 h-[60px] flex items-center rounded-full font-medium text-[18px] hover:bg-[#1a2750] hover:scale-105 hover:shadow-xl active:scale-95 transition-all duration-200"
            >
              무료로 밍글 시작하기
            </a>
          </div>
          <p className="text-[#152042]/60 text-sm">
            설치 없이 무료로 즉시 시작<br />
            이미 마음사랑 회원이라면 동일 계정으로 로그인 가능
          </p>
        </div>
      </div>
    </section>
  );
}
