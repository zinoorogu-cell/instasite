import Head from 'next/head'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PLANS = [
  {
    id: 'business',
    name: 'Business',
    price: '₦80,000',
    desc: 'Perfect for small businesses needing a clean, professional online presence.',
    features: [
      '1–5 custom pages',
      'Free .com.ng domain (1 year)',
      'SSL certificate included',
      'Hosting on Verpex',
      'Unlimited bandwidth',
      'Professional business email',
      'Live WhatsApp chat widget',
      'Mobile responsive design',
      'Google Maps integration',
      'Social media links',
      'Contact form',
      'Basic SEO setup',
    ],
    cta: 'Choose Business',
    featured: false,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    price: '₦120,000',
    desc: 'Everything in Business, plus a full online store to sell your products 24/7.',
    features: [
      'Everything in Business',
      'Unlimited product listings',
      'Shopping cart & checkout',
      'Paystack payment integration',
      'Inventory management',
      'Order tracking system',
      'Customer accounts & login',
      'Discount & coupon codes',
      'Product search & filters',
      'Sales dashboard',
      'Order email notifications',
      'Advanced SEO setup',
    ],
    cta: 'Choose E-Commerce',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '₦300,000',
    desc: 'Ideal for hotels, restaurants, and businesses needing advanced features.',
    features: [
      'Everything in E-Commerce',
      'Booking & reservation system',
      'Table / room management',
      'Digital menu management',
      'CRM integration',
      'Staff login portal',
      'Multi-location support',
      'Event calendar',
      'Priority 24/7 support',
      'Custom functionality',
      'Analytics & reporting',
      'Dedicated project manager',
    ],
    cta: 'Choose Enterprise',
    featured: false,
  },
  {
    id: 'custom',
    name: 'Custom',
    price: 'Contact us',
    desc: 'Unique project? We build exactly what you need, priced to fit your budget.',
    features: [
      'Web apps & portals',
      'API integrations',
      'Custom databases',
      'SaaS platforms',
      'Ongoing maintenance plans',
      'Dedicated project manager',
    ],
    cta: 'Discuss my project',
    featured: false,
    custom: true,
  },
]

const FAQS = [
  {
    q: 'How does the 24-hour process work?',
    a: 'You fill our short form. We use your info to build a live demo within 24 hours. You review it, request any changes, then approve. Once you\'re happy, we send a payment link. After payment, we connect your domain and your site goes live.',
  },
  {
    q: 'Do I get to see the website before I pay?',
    a: 'Yes! We build a full live demo first. You only pay after you\'ve reviewed the demo and are completely satisfied with it.',
  },
  {
    q: 'What is included in the free .com.ng domain?',
    a: 'We register a .com.ng domain in your business name for free for the first year. Renewal is at standard rates thereafter. You can also use a domain you already own.',
  },
  {
    q: 'Can I make changes after the website is live?',
    a: 'Yes. Minor text and image updates are included in the first 30 days. Ongoing maintenance plans are available for regular updates.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We use Paystack, which supports all Nigerian bank transfers, cards (Mastercard, Visa, Verve), USSD, and bank direct payment.',
  },
  {
    q: 'Can I upgrade my plan later?',
    a: 'Absolutely. You can upgrade from Business to E-Commerce or Enterprise at any time. We\'ll only charge the difference.',
  },
]

const COLORS = [
  { hex: '#185FA5', name: 'Blue' },
  { hex: '#1D9E75', name: 'Green' },
  { hex: '#D85A30', name: 'Orange' },
  { hex: '#D4537E', name: 'Pink' },
  { hex: '#7F77DD', name: 'Purple' },
  { hex: '#BA7517', name: 'Gold' },
  { hex: '#2C2C2A', name: 'Black' },
  { hex: '#888780', name: 'Gray' },
]

function CheckIcon() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="8" fill="#E6F1FB" />
      <path d="M5 8l2 2 4-4" stroke="#185FA5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [openFaq, setOpenFaq] = useState(null)
  const [form, setForm] = useState({ bizName: '', bizType: '', pages: '', contactName: '', phone: '', email: '', notes: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.bizName || !form.bizType || !selectedPlan || !form.contactName || !form.phone || !form.email) {
      alert('Please fill in all required fields.')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, plan: selectedPlan, color: selectedColor }),
      })
      if (res.ok) setStatus('success')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  const pickPlan = (id) => {
    setSelectedPlan(id)
    document.getElementById('start')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Head>
        <title>InstaSite by OGR — Professional Websites in 24 Hours</title>
        <meta name="description" content="We build professional websites for Nigerian businesses in under 24 hours. See your demo before you pay. Starting from ₦80,000/year." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="InstaSite by OGR — Your Website in 24 Hours" />
        <meta property="og:description" content="Professional websites for Nigerian businesses. Demo first, pay after approval." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main className="pt-16">

        {/* ── HERO ── */}
        <section className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 pointer-events-none" aria-hidden>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50 opacity-40 rounded-bl-[80px]" />
            <div className="absolute top-20 right-10 w-72 h-72 rounded-full border border-brand-100 opacity-30" />
            <div className="absolute top-32 right-24 w-40 h-40 rounded-full border border-brand-100 opacity-30" />
          </div>
          <div className="max-w-6xl mx-auto px-5 py-24 md:py-32 relative">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-600 text-xs font-medium px-4 py-1.5 rounded-full mb-6 fade-up">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Website delivered in under 24 hours
              </div>
              <h1 className="fade-up delay-1 text-5xl md:text-6xl font-semibold leading-[1.08] mb-5 tracking-tight" style={{fontFamily:'Fraunces,serif'}}>
                Your business deserves to be{' '}
                <em className="text-brand-600 not-italic">online — fast.</em>
              </h1>
              <p className="fade-up delay-2 text-gray-500 text-lg leading-relaxed mb-8 max-w-xl">
                Fill a short form. We build your live demo within 24 hours. You approve. Then we go live — with your own domain, SSL, hosting, and email all included.
              </p>
              <div className="fade-up delay-3 flex flex-wrap gap-3">
                <a href="#start" className="btn-primary text-base py-3.5 px-8">Build my website</a>
                <a href="#pricing" className="btn-ghost text-base py-3.5 px-8">See pricing</a>
              </div>
              <div className="fade-up delay-4 mt-10 flex flex-wrap gap-x-6 gap-y-2">
                {['Free .com.ng domain','SSL secured','Demo before payment','Live in &lt;24 hrs'].map(t => (
                  <span key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <span dangerouslySetInnerHTML={{__html: t}} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="how" className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag mb-2">Process</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-3 tracking-tight" style={{fontFamily:'Fraunces,serif'}}>Simple as 1, 2, 3</h2>
            <p className="text-gray-500 mb-12 max-w-xl">No technical knowledge needed. We handle everything from design to going live.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { n:'01', title:'Fill the form', body:'Tell us your business name, type, preferred colors, pages needed, and contact info. Takes 2 minutes.' },
                { n:'02', title:'We build your demo', body:'Our team designs and develops your website within 24 hours. You\'ll receive a live preview link to review.' },
                { n:'03', title:'You approve', body:'Review the demo. Request changes if needed — all free. Once you\'re satisfied, approve and we send your payment link.' },
                { n:'04', title:'You go live', body:'Pay securely via Paystack. Pick your domain and we connect everything. Your business is live within hours.' },
              ].map(s => (
                <div key={s.n} className="bg-white border border-gray-100 rounded-xl p-6">
                  <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center mb-4">
                    <span className="text-brand-600 font-semibold text-sm">{s.n}</span>
                  </div>
                  <h3 className="font-semibold text-base mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section id="pricing" className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <p className="section-tag mb-2">Packages</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-3 tracking-tight" style={{fontFamily:'Fraunces,serif'}}>Transparent pricing</h2>
            <p className="text-gray-500 mb-12 max-w-xl">All plans include hosting, SSL, a free .com.ng domain, and unlimited bandwidth. Billed yearly. <strong className="text-gray-700">You only pay after approving your demo.</strong></p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {PLANS.map(plan => (
                <div key={plan.id} className={`relative flex flex-col rounded-xl border p-6 ${plan.featured ? 'border-brand-400 border-2 shadow-sm' : 'border-gray-100'} ${plan.custom ? 'border-dashed' : ''}`}>
                  {plan.featured && (
                    <div className="absolute -top-3 left-6">
                      <span className="bg-brand-600 text-white text-xs font-medium px-3 py-1 rounded-full">Most popular</span>
                    </div>
                  )}
                  <div className="mb-4">
                    <h3 className="font-semibold text-base mb-1" style={{fontFamily:'Fraunces,serif'}}>{plan.name}</h3>
                    <div className="text-2xl font-semibold text-brand-600 mb-1">{plan.price} {!plan.custom && <span className="text-sm text-gray-400 font-normal">/ year</span>}</div>
                    <p className="text-xs text-gray-400 leading-relaxed">{plan.desc}</p>
                  </div>
                  <ul className="flex flex-col gap-2 flex-1 mb-5">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-xs text-gray-500">
                        <CheckIcon />{f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => pickPlan(plan.id)}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium transition-colors duration-150 ${plan.featured ? 'bg-brand-600 text-white hover:bg-brand-800' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-5">
            <p className="section-tag mb-2">Questions</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-10 tracking-tight" style={{fontFamily:'Fraunces,serif'}}>Frequently asked</h2>
            <div className="flex flex-col divide-y divide-gray-100">
              {FAQS.map((faq, i) => (
                <div key={i} className="py-4">
                  <button
                    className="w-full flex items-center justify-between text-left gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-sm font-medium text-gray-800">{faq.q}</span>
                    <span className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-3 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INTAKE FORM ── */}
        <section id="start" className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-5">
            <p className="section-tag mb-2">Get started</p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-2 tracking-tight" style={{fontFamily:'Fraunces,serif'}}>Build my website</h2>
            <p className="text-gray-500 text-sm mb-8">Fill in your details below. We'll build your live demo within 24 hours — no payment yet.</p>

            {status === 'success' ? (
              <div className="bg-green-50 border border-green-100 rounded-xl p-8 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2" style={{fontFamily:'Fraunces,serif'}}>Request received!</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Thank you! We've received your request and will reach out on WhatsApp within 30 minutes to confirm. Your live demo will be ready within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-100 rounded-xl p-6 md:p-8 flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="label">Business name *</label>
                    <input className="input-field" placeholder="e.g. Mama Nkechi Foods" value={form.bizName} onChange={e => setForm({...form, bizName: e.target.value})} required />
                  </div>
                  <div>
                    <label className="label">Business type *</label>
                    <select className="input-field" value={form.bizType} onChange={e => setForm({...form, bizType: e.target.value})} required>
                      <option value="">Select type</option>
                      {['Restaurant / Food','Retail / Shop','Hotel / Hospitality','Professional Services','Healthcare','Fashion / Beauty','Real Estate','Education','Tech / Startup','Church / NGO','Other'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="label">Package *</label>
                    <select className="input-field" value={selectedPlan} onChange={e => setSelectedPlan(e.target.value)} required>
                      <option value="">Select package</option>
                      <option value="business">Business — ₦80,000/yr</option>
                      <option value="ecommerce">E-Commerce — ₦120,000/yr</option>
                      <option value="enterprise">Enterprise — ₦300,000/yr</option>
                      <option value="custom">Custom — Contact us</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Number of pages</label>
                    <select className="input-field" value={form.pages} onChange={e => setForm({...form, pages: e.target.value})}>
                      <option value="">Select</option>
                      <option>1–2 pages</option>
                      <option>3–5 pages</option>
                      <option>6–10 pages</option>
                      <option>10+ pages</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Preferred brand colors</label>
                  <div className="flex gap-2.5 flex-wrap mt-1">
                    {COLORS.map(c => (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`w-7 h-7 rounded-full transition-all ${selectedColor === c.name ? 'ring-2 ring-offset-2 ring-brand-600 scale-110' : ''}`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                  {selectedColor && <p className="text-xs text-gray-400 mt-1">{selectedColor} selected</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="label">Your name *</label>
                    <input className="input-field" placeholder="Full name" value={form.contactName} onChange={e => setForm({...form, contactName: e.target.value})} required />
                  </div>
                  <div>
                    <label className="label">Phone / WhatsApp *</label>
                    <input className="input-field" placeholder="08012345678" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                  </div>
                </div>

                <div>
                  <label className="label">Email address *</label>
                  <input type="email" className="input-field" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                </div>

                <div>
                  <label className="label">Anything else we should know?</label>
                  <textarea className="input-field min-h-[90px] resize-y" placeholder="Describe your vision, share competitor sites, or ask a question..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    Something went wrong. Please try again or WhatsApp us directly.
                  </p>
                )}

                <button type="submit" disabled={status === 'loading'} className="btn-primary justify-center py-3.5 text-base w-full">
                  {status === 'loading' ? 'Submitting...' : 'Submit — see my demo in 24 hours'}
                </button>
                <p className="text-xs text-center text-gray-400">No payment yet. You only pay after approving your demo.</p>
              </form>
            )}
          </div>
        </section>

        {/* ── BOTTOM CTA ── */}
        <section className="bg-brand-600 py-16">
          <div className="max-w-3xl mx-auto px-5 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4" style={{fontFamily:'Fraunces,serif'}}>Ready to grow your business online?</h2>
            <p className="text-brand-100 mb-8 text-sm">Join Nigerian businesses getting online fast with InstaSite.</p>
            <a href="#start" className="inline-flex items-center gap-2 bg-white text-brand-600 font-medium px-8 py-3.5 rounded-lg hover:bg-brand-50 transition-colors">
              Get started today
            </a>
          </div>
        </section>

      </main>

      <Footer />

      {/* WhatsApp bubble */}
      <a
        href="https://wa.me/2348000000000?text=Hi, I'm interested in building a website with InstaSite"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center shadow-lg transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}
