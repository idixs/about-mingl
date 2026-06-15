import { Instagram } from 'lucide-react';
import { MinglLogo } from './MinglLogo';

export function Footer() {
  return (
    <footer className="py-16 px-6 bg-white border-t border-gray-100">
      <div className="max-w-[1180px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="flex-1">
            <MinglLogo className="h-12 w-auto mb-8" />
            <div className="text-sm text-gray-700 mb-4">
              <a href="#" className="hover:text-emerald-600 transition">밍글이용약관</a>
              <span className="mx-2 text-gray-300">|</span>
              <a href="#" className="hover:text-emerald-600 transition">개인정보처리방침</a>
            </div>
            <div className="text-[13px] text-gray-500 space-y-2 leading-relaxed">
              <p>(주)마음사랑 / 04795 서울 성동구 아차산로7나길 18 성수에이팩센터 1005호</p>
              <p>TEL: 02-511-1405 / FAX: 02-511-1407 / expert@mingl.kr</p>
              <p>
                대표이사: 이민식 / 사업자등록번호: 211-81-02228 / 통신판매신고: 2022-서울성동-00418 /
                개인정보책임자: 문정배 / 사업자등록정보확인 / 호스팅 서비스 제공: Amazon Web Services, Inc.
              </p>
              <p className="pt-2">Copyright © 2026 maumsarang.co.,Ltd. All rights reserved.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              aria-label="Blog"
              className="px-3 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition text-sm"
            >
              blog
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
