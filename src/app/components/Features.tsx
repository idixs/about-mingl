export function Features() {
  const items = [
    {
      badges: [
        { label: '지금', type: 'active' as const },
        { label: '상담관리', type: 'active' as const },
      ],
      title: '흩어진 도구를 하나로 모읍니다',
      description:
        '예약, 문서, 검사, 채팅 매번 다른 앱을 열고 닫는 것만으로도 상담의 흐름이 끊깁니다.\n상담의 시작부터 끝까지 밍글 하나로 해결해, 온전히 내담자에게 집중할 수 있습니다.',
      href: 'https://minglv2.vercel.app/',
    },
    {
      badges: [
        { label: '예정', type: 'upcoming' as const },
        { label: '심리교육', type: 'upcoming' as const },
      ],
      title: '성장의 기회는 누구에게나 열려 있어야 합니다',
      description: '좋은 강의는 더 많은 상담사들에게 열려 있어야 합니다.\n배우고 싶은 상담사와 지식을 나누고 싶은 전문가를 이어줍니다.',
      href: 'https://classmingl.vercel.app/',
    },
    {
      badges: [
        { label: '예정', type: 'upcoming' as const },
        { label: '커뮤니티', type: 'upcoming' as const },
      ],
      title: '상담사는 혼자 일하지만, 혼자여서는 안 됩니다',
      description: '비밀보장의 특성 상 상담사는 고립되기 쉽습니다.\n전문가들이 홀로 짊어진 무게를 함께 나누고, 서로 소통하며 성장할 수 있는 안전한 네트워크를 제공합니다.',
    },
    {
      badges: [
        { label: '예정', type: 'upcoming' as const },
        { label: '매칭', type: 'upcoming' as const },
      ],
      title: '도움이 필요할 때, 상담사를 만날 수 있어야 합니다',
      description: '내담자가 상담이 필요하다고 느끼는 순간 상담사가 곁에 있을 수 있도록,\n밍글이 내담자와 상담사를 연결합니다.',
    },
  ];

  return (
    <section id="about" className="pt-12 pb-20 px-6" style={{ background: 'linear-gradient(276deg, #48a6a5 0%, #48a666 100%)' }}>
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-white/70 mb-4 text-[14px]">밍글의 비전</p>
          <h2 className="mb-6 text-[40px] leading-tight text-white">
            <span className="font-light">상담사가 소진되지 않아야</span><br />
            <span className="font-bold">내담자도 더 잘 도울 수 있습니다</span>
          </h2>
          <p className="text-white/80 leading-relaxed text-[16px]">
            마음사랑은 20여 년간 상담사와 함께하며,<br />
            상담에 온전히 집중할 수 있는 환경을 고민해왔습니다.<br />
            그 고민 끝에 밍글이 만들어졌습니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => {
            const Tag: any = item.href ? 'a' : 'div';
            const linkProps = item.href
              ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
              : {};
            return (
              <Tag
                key={item.title}
                {...linkProps}
                className={`bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition h-full flex flex-col ${
                  item.href ? 'cursor-pointer' : ''
                }`}
              >
                <div className="flex gap-2 mb-3">
                  {item.badges.map((b, i) => (
                    <span
                      key={b.label}
                      className={`inline-flex items-center px-3 py-1 rounded-full border text-xs ${
                        i === 1 ? 'font-bold' : ''
                      } ${
                        b.type === 'active'
                          ? i === 1
                            ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : i === 1
                            ? 'bg-gray-200 border-gray-300 text-gray-700'
                            : 'bg-gray-100 border-gray-200 text-gray-500'
                      }`}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-gray-600 whitespace-pre-line leading-relaxed tracking-[-1px]">{item.description}</p>
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
