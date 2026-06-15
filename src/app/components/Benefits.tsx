export function Benefits() {
  const personas = [
    {
      title: '상담 초보자',
      subtitle: '수련은 막막하지만,\n혼자 헤맬 필요는 없습니다',
      description: '처음 내담자를 만나는 순간부터, 기록하고 관리하는 법까지. 상담사의 평생 러닝메이트가 되겠습니다.',
    },
    {
      title: '상담 전문가',
      subtitle: '경험이 쌓일수록\n관리해야 할 것도 많아집니다',
      description: '여러 기관, 많은 내담자, 복잡한 일정 관리까지. 전문가의 깊이를 유지하면서도 상담 관리를 효율적으로 할 수 있습니다.',
    },
    {
      title: '센터 운영자',
      subtitle: '상담을 잘 하는 것과\n센터를 잘 운영하는 건 다른 일입니다',
      description: '행정에 치이지 않고 내담자와 팀에 집중할 수 있도록, 운영의 무게를 함께 나눕니다.',
    },
  ];


  const features = [
    {
      title: '예약 관리',
      description: '모든 센터의 상담 일정을 한 화면에서 확인합니다. 예약 전날 내담자에게 일정 안내 알림톡이 자동으로 전송됩니다.',
    },
    {
      title: '문서 관리',
      description: '상담에 필요한 문서를 미리 보내두면, 내담자가 편한 시간에 작성해옵니다. 상담 시간을 온전히 상담에만 쓸 수 있습니다.',
    },
    {
      title: '검사 관리·해석봇(베타)',
      description: 'MMPI, TCI부터 PHQ, GAD, SCT 무료검사까지 한 곳에서 관리합니다. 때로 막막했던 검사 해석을 AI 해석봇이 함께 합니다.',
    },
    {
      title: '안전한 채팅',
      description: '상담사의 개인 번호를 알려주지 않아도 됩니다. 모든 채팅은 암호화되어, 내담자와 안전하게 소통할 수 있습니다.',
    },
    {
      title: '내담자 통합 관리',
      description: '여러 센터에서 내담자를 만나도 괜찮습니다. 모든 내담자의 회기 기록, 검사, 문서를 상담사ID에서 통합 관리할 수 있습니다.',
    },
    {
      title: '대시보드·통계',
      description: '상담 및 검사 현황을 한눈에 파악할 수 있습니다. 데이터를 기반으로 상담 운영이 체계화됩니다.',
    },
  ];

  const cardClass =
    'bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition h-full flex flex-col';

  return (
    <section id="features" className="py-20 px-6 bg-[#f4f6f8]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#00a95c] mb-4 text-[14px]">당신을 위한 밍글</p>
          <h2 className="mb-6 text-[40px] leading-tight">
            <span className="font-light">상담사라면 누구나,</span><br />
            <span className="font-bold">어느 단계에서든 시작할 수 있습니다</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-[16px]">
            좋은 상담의 시작은 상담사를 더 잘 지원하는 것이라고 믿습니다
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {personas.map((p) => (
            <div key={p.title} className={cardClass}>
              <p className="mb-3 text-[#00a95c] text-sm">{p.title}</p>
              <h3 className="mb-4 text-[18px] font-bold leading-snug whitespace-pre-line">{p.subtitle}</h3>
              <p className="text-gray-600 leading-relaxed tracking-[-0.8px] text-[14px]">{p.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <p className="text-[#00a95c] mb-4 text-[14px]">핵심 무료 기능</p>
          <h2 className="mb-6 text-[40px] leading-tight">
            <span className="font-light">상담 운영의 모든 순간,</span><br />
            <span className="font-bold">밍글이 옆에 있습니다</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-[16px]">
            설치 비용도 필요 없습니다. 지금 바로 모든 기능을 무료로 경험하세요.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className={cardClass}>
              <h3 className="mb-3 text-[#00a95c]">{f.title}</h3>
              <p className="text-gray-600 whitespace-pre-line leading-relaxed tracking-[-0.8px]">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
