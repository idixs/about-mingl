import { ChevronRight } from 'lucide-react';

export function CTA() {
  const stories = [
    {
      quote:
        '여러 기관에서 진행한 회기 내용과 횟수를 관리하기가 쉽지 않은데, 밍글에서 한 눈에 제가 만나는 내담자에 대해 알아야 할 것, 고민해야 할 것 등을 볼 수 있어요. 잘 만든 가계부 느낌이 납니다.',
      name: '이채민 선생님',
      role: '상담심리사',
    },
    {
      quote:
        '1인 상담센터를 운영하는 입장에서 가장 유용하게 사용하는 기능은 ‘무료 상담 예약 알림’입니다. 이 기능만으로도 앞으로 계속 밍글을 사용할 충분한 이유가 될 것 같습니다.',
      name: '조소현 선생님',
      role: '상담센터 원장',
    },
    {
      quote:
        '보통은 문서 작성에 시간이 소요되어 조금 일찍 오시기를 권유드려야 했어요. 하지만 밍글에서 문서를 전송하면, 내담자가 여유로운 시간에 미리 살펴볼 수 있고, 상담자도 내담자 정보를 미리 파악할 수 있어 좋았습니다.',
      name: '김아라 선생님',
      role: '심리상담소 소장',
    },
  ];

  return (
    <>
      <section className="py-20 px-6 bg-[#e3f6ed]">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#00a95c] mb-4 text-[14px]">상담사 이야기</p>
            <h2 className="mb-6 text-[40px] leading-tight">
              <span className="font-light">밍글을 먼저 써본</span><br />
              <span className="font-bold">상담사들이 직접 말합니다</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-[16px]">
              밍글을 실제 사용해보신 선생님들의 솔직한 경험을 전합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((s) => (
              <div
                key={s.name}
                className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition flex flex-col h-full"
              >
                <p className="text-gray-700 mb-6 leading-relaxed">“{s.quote}”</p>
                <div className="mt-auto">
                  <p className="text-gray-900 text-sm font-medium">{s.name}</p>
                  <p className="text-gray-500 text-xs">{s.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#005e49]">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#00a95c] mb-4 text-[14px]">APP</p>
            <h2 className="mb-6 text-[40px] leading-tight text-white">
              <span className="font-light">상담실 밖에서도</span><br />
              <span className="font-bold">연결은 계속됩니다</span>
            </h2>
            <p className="text-white/80 leading-relaxed text-[16px]">
              상담사와 내담자를 위한 전용 앱을 만나보세요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="mb-2 text-[#009966]">상담사앱</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                이동 중에도 일정을 확인하고,<br />
                내담자의 문서 작성 완료나 채팅 알림을 바로 받아볼 수 있어요.
              </p>
              <div className="flex gap-3">
                <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  App Store
                </a>
                <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.48c-.36-.17-.58-.54-.58-.95V1.47c0-.41.22-.78.58-.95l11.83 11.48L3.18 23.48zm1.47-22.8L16.11 11.6l-2.52 2.45L4.65.68zm13.89 10.45l2.83 1.64c.39.23.63.64.63 1.09s-.24.86-.63 1.09l-2.83 1.64-2.88-2.8 2.88-2.66zm-3.84 3.62l-2.52 2.45L4.65 23.32l8.93-8.94 1.12-1.09.01.02-.01-.06z"/></svg>
                  Google Play
                </a>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition">
              <h3 className="mb-2 text-[#009966]">내담자앱</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                상담사와 채팅으로 소통하고,<br />
                검사 결과와 문서를 내 손 안에서 안전하게 보관할 수 있어요.
              </p>
              <div className="flex gap-3">
                <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                  App Store
                </a>
                <a href="#" className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.48c-.36-.17-.58-.54-.58-.95V1.47c0-.41.22-.78.58-.95l11.83 11.48L3.18 23.48zm1.47-22.8L16.11 11.6l-2.52 2.45L4.65.68zm13.89 10.45l2.83 1.64c.39.23.63.64.63 1.09s-.24.86-.63 1.09l-2.83 1.64-2.88-2.8 2.88-2.66zm-3.84 3.62l-2.52 2.45L4.65 23.32l8.93-8.94 1.12-1.09.01.02-.01-.06z"/></svg>
                  Google Play
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#00a95c] text-white">
        <div className="max-w-[1180px] mx-auto text-center">
          <h2 className="mb-6 text-[40px] leading-tight">
            <span className="font-light">상담에만 집중하는 하루,</span><br />
            <span className="font-bold">지금 바로 시작하세요</span>
          </h2>
          <p className="text-emerald-100 mb-10 text-[20px]">설치 없이 무료로 즉시 시작</p>
          <button className="bg-white text-emerald-700 px-10 py-[18px] rounded-full font-bold hover:bg-emerald-50 transition inline-flex items-center gap-2">
            무료로 밍글 시작하기
            <ChevronRight className="w-5 h-5" />
          </button>
          
        </div>
      </section>
    </>
  );
}
