export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-5 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-xs" style={{fontFamily:'Fraunces,serif'}}>IS</span>
              </div>
              <span className="font-semibold text-sm" style={{fontFamily:'Fraunces,serif'}}>
                Insta<span className="text-brand-600">Site</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">Professional websites for Nigerian businesses — built in under 24 hours.</p>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-700 mb-3 uppercase tracking-wider">Quick links</p>
            <div className="flex flex-col gap-2">
              <a href="/#how" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">How it works</a>
              <a href="/#pricing" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Pricing</a>
              <a href="/#faq" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">FAQ</a>
              <a href="/#start" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">Get started</a>
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-700 mb-3 uppercase tracking-wider">Contact us</p>
            <div className="flex flex-col gap-2">
              <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-2">
                <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xs">W</span>
                WhatsApp us
              </a>
              <a href="mailto:hello@instasiteogr.com.ng" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">hello@instasiteogr.com.ng</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-300">&copy; {year} OGR — InstaSite. All rights reserved.</p>
          <p className="text-xs text-gray-300">Hosted on <a href="https://verpex.com" target="_blank" rel="noreferrer" className="hover:text-brand-600 transition-colors">Verpex</a> &nbsp;·&nbsp; Payments by Paystack</p>
        </div>
      </div>
    </footer>
  )
}
