import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Process() {
  const tabs = [
    {
      key: '기술적 보호',
      items: [
        {
          title: '24시간 해킹 방어',
          description:
            '웹 방화벽, IPS, IDS 등 보안 전문 업체와 함께 24시간 외부 공격을 막고 있습니다. 연 1회 이상의 취약성 점검을 통해 보안의 아주 작은 빈틈까지 선제적으로 차단합니다.',
        },
        {
          title: '암호화된 통신망',
          description:
            '개인정보가 오가는 모든 통신 구간은 암호화되어 있습니다. 전송 중에 탈취되더라도, 내용은 절대 열람할 수 없습니다.',
        },
        {
          title: 'PC 및 저장매체 보안',
          description:
            '악성프로그램 차단 솔루션을 통해 개인정보를 다루는 모든 PC를 방어합니다. 사내에서 사용되는 외부 저장 매체에 대한 철저한 관리를 통해 정보 유출을 원천 차단합니다.',
        },
      ],
    },
    {
      key: '조직적 관리',
      items: [
        {
          title: '보안 조직 운영',
          description:
            '정보 보안을 전문적으로 관리하는 사내 보안 조직이 보안 체계를 지속적으로 점검합니다.',
        },
        {
          title: '물리적 출입 통제',
          description:
            '개인정보가 있는 구간은 출입을 제한하고, 출입 기록을 꼼꼼히 관리합니다.',
        },
        {
          title: '사고 대응 계획',
          description:
            '재해·재난 등 위기 상황에 대한 대응 계획을 미리 수립해 운영하고 있습니다.',
        },
      ],
    },
    {
      key: '정보 보호',
      items: [
        {
          title: '내부에서도 열람 불가',
          description:
            '상담 기록에 접근할 수 있는 인원은 최소한으로 제한되어 있습니다. 마음사랑 직원도 내담자의 상담 내용을 열람할 수 없습니다.',
        },
        {
          title: '접근 이력 전수 기록',
          description:
            '담당자가 바뀌면 권한도 즉시 업데이트되고, 모든 접근 이력이 기록됩니다.',
        },
        {
          title: '위탁업체 연 1회 점검',
          description:
            '외부 업체에 업무를 위탁하는 경우에도 정기적으로 안전하게 관리되고 있는지 점검합니다.',
        },
      ],
    },
  ];

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = tabs[active];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % tabs.length);
    }, 3500);
    return () => clearInterval(id);
  }, [paused, tabs.length]);

  const securityFaqs = [
    {
      question: 'Q. 입력한 정보를 마음사랑에서 볼 수 있나요?',
      answer:
        '볼 수 없습니다. 입력하신 정보(상담일지, 검사 결과 등)는 국가사이버안보센터에서 검증된 알고리즘으로 암호화되어 저장되며, 접근 권한이 엄격하게 제한되어 있습니다. 개인정보 처리 시스템에 접근할 수 있는 인원은 최소화되어 있고, 접근하더라도 상담 기록 등은 암호화되어 있어 열람할 수 없습니다. 마음사랑은 정보를 서비스 운영 목적 외에 활용하지 않으며, 이를 위한 내부 관리 체계를 지속적으로 점검하고 있으니 안심하고 사용하셔도 됩니다.',
    },
    {
      question: 'Q. 클라우드에 저장되는 정보에 누가 접근할 수 있나요?',
      answer:
        '클라우드에 저장된 정보는 접근 권한을 가진 최소한의 인원만 접근할 수 있도록 철저하게 관리되고 있습니다. 담당자가 변경될 경우 권한도 즉시 업데이트되며, 권한 부여·변경·삭제 이력이 모두 기록됩니다. 저장되는 모든 정보는 암호화되어 있어, 설령 외부에서 접근을 시도하더라도 내용을 확인할 수 없습니다. 또한 외부 업체에 관련 업무를 위탁하는 경우에도 연 1회 이상 점검을 통해 안전하게 관리되고 있습니다.',
    },
  ];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-20 px-6">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#00a95c] mb-4 text-[14px]">강력한 보안</p>
          <h2 className="mb-6 text-[40px] leading-tight">
            <span className="font-light">내담자의 이야기는</span><br />
            <span className="font-bold">가장 안전한 곳에 보관되어야 합니다</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-[16px]">
            상담 기록은 내담자가 가장 취약한 순간을 담고 있습니다.<br />
            밍글은 그 무게를 알기에, 보안에 타협하지 않습니다.
          </p>
        </div>

        <div
          className="flex justify-center gap-8 mb-10 border-b border-gray-200"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {tabs.map((tab, idx) => (
            <button
              key={tab.key}
              onClick={() => setActive(idx)}
              className={`pb-4 px-2 transition border-b-2 -mb-px ${
                active === idx
                  ? 'border-emerald-600 text-emerald-600'
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.key}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[260px] md:min-h-[220px]">
          {current.items.map((item) => (
            <div key={item.title} className="transition">
              <h3 className="mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 space-y-3">
          {securityFaqs.map((faq, index) => (
            <div
              key={faq.question}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-md transition"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition text-left"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-5 text-gray-600 border-t border-gray-100 pt-4 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
