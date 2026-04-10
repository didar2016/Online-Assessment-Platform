import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-header-bg text-gray-300 py-5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Powered by + Logo */}
          <div className="flex items-center gap-2.5">
            <span className="text-sm text-gray-400">Powered by</span>
            <Image
              src="/footerlogo.png"
              alt="AKiJ Resource"
              width={120}
              height={32}
              className="object-contain"
            />
          </div>

          {/* Right: Helpline */}
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-end gap-3 sm:gap-5 text-sm w-full sm:w-auto">
            <span className="font-medium text-gray-300">Helpline</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400 flex-shrink-0">
                  <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-300">+88 011020202505</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-400 flex-shrink-0">
                  <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                  <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                </svg>
                <span className="text-gray-300">support@akij.work</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
