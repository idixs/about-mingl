import { useState, useMemo } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const categories = ['전체', '기본 안내', '계정·가입', '기능 사용법', '요금·결제'] as const;

type Category = (typeof categories)[number];

interface FaqItem {
  question: string;
  answer: string;
  category: Category;
}

const faqs: FaqItem[] = [
  {
    category: '기본 안내',
    question: '밍글(Mingl)이 무엇인가요?',
    answer:
      '밍글은 마음사랑이 만든 상담사 전용 올인원 플랫폼입니다. 예약 관리, 문서 전송, 심리검사, 내담자 채팅까지 상담 운영에 필요한 모든 것을 하나의 서비스로 제공합니다. 설치 없이 웹에서 바로 사용할 수 있고, 핵심 기능은 무료입니다.',
  },
  {
    category: '기본 안내',
    question: '밍글은 왜 만들어졌나요?',
    answer:
      '마음사랑은 상담사가 덜 소진되고, 더 유능감을 느끼며 일할 수 있는 환경을 오랫동안 고민해왔습니다. 밍글은 그 고민에서 시작해, 전문가가 스스로의 성장에 집중하며 즐겁게 일할 수 있기를 바라는 마음으로 탄생했습니다.',
  },
  {
    category: '기본 안내',
    question: '왜 무료로 제공되나요?',
    answer:
      '초심 상담사부터 숙련된 전문가까지, 누구나 비용 부담 없이 좋은 시스템을 누릴 수 있어야 한다고 생각합니다. 상담사의 성장이 곧 우리 사회의 마음 건강으로 이어진다는 믿음으로, 그 여정을 아낌없이 지원합니다.',
  },
  {
    category: '기본 안내',
    question: '밍글이 꿈꾸는 방향은 무엇인가요?',
    answer:
      "'섞이다, 어우러지다'라는 이름처럼, 상담 전문가들이 안전하게 서로의 경험을 나누고, 배우고, 각자의 잠재력을 마음껏 펼치는 따뜻한 연대의 공간이 되는 것입니다.",
  },
  {
    category: '기본 안내',
    question: '밍글과 Mscore는 뭐가 다른가요?',
    answer:
      'Mscore는 심리검사 채점·분석에 특화된 서비스이며, 밍글은 상담 예약·문서·검사·채팅을 통합한 상담 운영 플랫폼입니다. 밍글 안에서 Mscore 검사를 연동할 수 있어, 두 서비스를 함께 사용 가능합니다.',
  },
  {
    category: '계정·가입',
    question: '밍글은 설치해야 하는 프로그램인가요?',
    answer:
      '아닙니다. 밍글은 웹 브라우저에서 바로 사용할 수 있는 서비스입니다. 별도 설치 없이 즉시 시작하실 수 있습니다. 더 편리한 사용을 위해 상담사 앱과 내담자 앱도 제공하고 있습니다.',
  },
  {
    category: '계정·가입',
    question: '구매 자격이 있는 상담사만 밍글을 이용할 수 있나요?',
    answer:
      '아닙니다. 마음사랑 회원이라면 구매 자격에 관계 없이 누구나 가입하여 이용하실 수 있습니다. 단, MMPI와 TCI 검사는 구매 시 자격 요건이 필요하며, 이를 제외한 모든 서비스는 자격 없이 이용하실 수 있습니다.',
  },
  {
    category: '계정·가입',
    question: '1인 센터를 운영 중인 상담사입니다. 기관 ID와 개인 ID 중 어떤 것으로 가입해야 하나요?',
    answer:
      '1인 센터 운영 시에도 기관 ID와 개인 ID 모두 가입을 권장합니다. 기관 ID는 센터 관리 등 행정 목적으로, 개인 ID는 실제 상담 업무(내담자 관리, 일정 등록 등)에 사용됩니다. 기관 ID에 개인 ID를 상담사로 등록하여 이용하시면 됩니다.',
  },
  {
    category: '기능 사용법',
    question: '내담자가 앱을 꼭 설치해야 하나요?',
    answer:
      '아닙니다. 앱 설치 없이도 링크를 통해 문서 작성, 검사 진행, 채팅 등 대부분의 기능을 이용할 수 있습니다. 앱을 설치하면 알림 수신과 기록 보관이 더욱 편리해집니다.',
  },
  {
    category: '기능 사용법',
    question: '예약 알림은 어떻게 발송되나요?',
    answer:
      '예약이 확정되면 내담자에게 자동으로 알림톡이 발송됩니다. 상담 전날과 당일에도 리마인드 알림이 전송되어, 내담자의 노쇼를 줄이는 데 도움이 됩니다.',
  },
  {
    category: '기능 사용법',
    question: '문서는 어떤 종류를 전송할 수 있나요?',
    answer:
      '접수면접지, 동의서, 설문지 등 상담에 필요한 다양한 문서를 내담자에게 전송할 수 있습니다. 내담자가 작성을 완료하면 알림을 받아 확인하실 수 있습니다.',
  },
  {
    category: '기능 사용법',
    question: '심리검사 결과는 어떻게 확인하나요?',
    answer:
      '밍글에서 발송한 심리검사는 내담자가 완료하면 자동으로 채점되어 결과를 확인하실 수 있습니다. Mscore와 연동되어 전문적인 해석 리포트도 제공됩니다.',
  },
  {
    category: '요금·결제',
    question: 'Mscore에서 구매한 캐시를 밍글에서도 쓸 수 있나요?',
    answer: '맞습니다. Mscore에서 구매한 캐시를 밍글에서도 동일하게 사용하실 수 있습니다.',
  },
  {
    category: '요금·결제',
    question: '유료 기능은 어떤 것들이 있나요?',
    answer:
      '심리검사 발송, AI 해석 리포트 등 일부 고급 기능은 캐시를 사용하여 이용하실 수 있습니다. 예약 관리, 문서 전송, 내담자 채팅 등 핵심 기능은 모두 무료입니다.',
  },
  {
    category: '요금·결제',
    question: '캐시는 어떻게 충전하나요?',
    answer:
      'Mscore 또는 밍글 내에서 신용카드, 계좌이체 등으로 간편하게 충전하실 수 있습니다. 충전한 캐시는 두 서비스에서 공통으로 사용됩니다.',
  },
];

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState<Category>('전체');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    let items = faqs;
    if (activeCategory !== '전체') {
      items = items.filter((faq) => faq.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      items = items.filter(
        (faq) => faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, searchQuery]);

  const groupedFaqs = useMemo(() => {
    const groups: { category: Category; items: FaqItem[] }[] = [];
    const categoryOrder: Category[] = ['기본 안내', '계정·가입', '기능 사용법', '요금·결제'];
    for (const cat of categoryOrder) {
      const items = filteredFaqs.filter((f) => f.category === cat);
      if (items.length > 0) groups.push({ category: cat, items });
    }
    return groups;
  }, [filteredFaqs]);

  let globalIndex = -1;

  return (
    <section id="faq">
      <div className="bg-[#005e49] text-white pt-40 pb-20 px-6">
        <div className="max-w-[1180px] mx-auto text-center">
          <p className="text-emerald-200 mb-4 text-[14px]">FAQ</p>
          <h2 className="mb-6 text-[40px] leading-tight">
            <span className="font-light">밍글에 대해</span><br />
            <span className="font-bold">궁금한 게 있으신가요?</span>
          </h2>
          <p className="text-emerald-100 leading-relaxed text-[16px] mb-10">
            가장 많이 물어보신 질문들을 모았습니다.
          </p>
          <div className="max-w-[560px] mx-auto relative">
            <input
              type="text"
              placeholder="질문을 검색해 보세요 (예: 무료, 설치, 내담자)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pr-12 rounded-full bg-white text-gray-900 placeholder-gray-400 text-[16px] outline-none"
            />
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="py-16 px-6 bg-white">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex gap-2 mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-5 py-2 rounded-full text-sm transition ${
                  activeCategory === cat
                    ? 'bg-emerald-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {groupedFaqs.map((group) => (
              <div key={group.category}>
                <p className="text-[#00a95c] text-[14px] font-medium mb-4">{group.category}</p>
                <div className="divide-y divide-gray-200 border-t border-gray-200">
                  {group.items.map((faq) => {
                    globalIndex++;
                    const idx = globalIndex;
                    return (
                      <div key={faq.question}>
                        <button
                          className="w-full py-5 flex items-center justify-between text-left hover:bg-gray-50 transition px-2"
                          onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                        >
                          <span className={`pr-4 text-[16px] ${openIndex === idx ? 'text-[#00a95c] font-bold' : ''}`}>{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 flex-shrink-0 transition-transform text-gray-400 ${
                              openIndex === idx ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {openIndex === idx && (
                          <div className="px-2 pb-5 text-gray-600 text-[14px] leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            {filteredFaqs.length === 0 && (
              <p className="text-center text-gray-400 py-10">검색 결과가 없습니다.</p>
            )}
          </div>

          <div className="mt-16 bg-[#e8f5ef] rounded-2xl px-8 py-8 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[18px] mb-2">원하는 답변을 찾지 못하셨나요?</h3>
              <p className="text-gray-600 text-[16px]">이메일이나 채팅으로 문의해 주시면 빠르게 답변 드립니다.</p>
            </div>
            <a
              href="mailto:support@maumsarang.com"
              className="bg-[#00a95c] text-white px-6 py-3 rounded-full font-medium hover:brightness-95 transition flex-shrink-0"
            >
              문의하기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
