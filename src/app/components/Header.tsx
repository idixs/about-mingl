import { MinglLogo } from './MinglLogo';

export function Header() {
  const isFaqPage = typeof window !== 'undefined' && window.location.pathname === '/faq';

  const navItems = [
    { href: '/', label: '밍글소개', active: !isFaqPage },
    { href: '/#features', label: '기능소개', active: false },
    { href: '/#story', label: '밍글스토리', active: false },
    { href: '/#guide', label: '이용가이드', active: false },
    { href: '/faq', label: 'FAQ', active: isFaqPage },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 pt-8">
      <div className="max-w-[1180px] mx-auto bg-white rounded-full shadow-sm px-6 py-3 flex items-center justify-between">
        <a href="/" aria-label="mingl home" className="flex items-center">
          <MinglLogo className="h-7 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`px-4 py-2 rounded-full transition ${
                item.active
                  ? 'bg-gray-100 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="https://minglv2.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#00a95c] text-white px-6 py-2 rounded-full hover:brightness-95 transition"
        >
          시작하기
        </a>
      </div>
    </header>
  );
}
