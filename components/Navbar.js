import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-semibold text-sm" style={{fontFamily:'Fraunces,serif'}}>IS</span>
          </div>
          <span className="font-semibold text-base tracking-tight" style={{fontFamily:'Fraunces,serif'}}>
            Insta<span className="text-brand-600">Site</span>
            <span className="text-gray-300 font-normal text-xs ml-1" style={{fontFamily:'DM Sans,sans-serif'}}>by OGR</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a href="/#how" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">How it works</a>
          <a href="/#pricing" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Pricing</a>
          <a href="/#faq" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">FAQ</a>
          <a href="/#start" className="btn-primary py-2 px-5 text-sm">Get started</a>
        </div>
        <button className="md:hidden p-2 flex flex-col gap-1.5" onClick={() => setOpen(!open)}>
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 flex flex-col gap-4">
          <a href="/#how" onClick={() => setOpen(false)} className="text-sm text-gray-600">How it works</a>
          <a href="/#pricing" onClick={() => setOpen(false)} className="text-sm text-gray-600">Pricing</a>
          <a href="/#faq" onClick={() => setOpen(false)} className="text-sm text-gray-600">FAQ</a>
          <a href="/#start" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">Get started</a>
        </div>
      )}
    </nav>
  )
}
