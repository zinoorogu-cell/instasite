import Head from 'next/head'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function ApprovePage() {
  const router = useRouter()
  const { ref } = router.query  // demo reference ID passed in URL

  const [feedback, setFeedback] = useState('')
  const [decision, setDecision] = useState(null) // 'approve' | 'changes'
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!decision) { setError('Please select approve or request changes.'); return }
    if (decision === 'changes' && !feedback.trim()) { setError('Please describe the changes you need.'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ref, decision, feedback }),
      })
      const data = await res.json()
      if (data.ok) setSubmitted(true)
      else setError('Something went wrong. Please contact us on WhatsApp.')
    } catch { setError('Could not submit. Please check your connection.') }
    setLoading(false)
  }

  return (
    <>
      <Head><title>Review Your Demo — InstaSite by OGR</title></Head>
      <Navbar />

      <main className="pt-28 pb-20 px-5 min-h-screen bg-gray-50">
        <div className="max-w-xl mx-auto">

          {submitted ? (
            <div className="bg-white border border-gray-100 rounded-xl p-10 text-center shadow-sm">
              {decision === 'approve' ? (
                <>
                  <div className="text-5xl mb-4">🎉</div>
                  <h1 className="font-display text-2xl font-semibold mb-3 text-gray-900">You approved your demo!</h1>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    We've received your approval. We'll send you a secure Paystack payment link via WhatsApp within the next 30 minutes. Once payment is confirmed, your domain will be connected and you'll be live!
                  </p>
                  <a href={`https://wa.me/${process.env.NEXT_PUBLIC_OWNER_WHATSAPP || '2348000000000'}`} target="_blank" rel="noopener noreferrer"
                    className="btn-green inline-flex">Chat with us on WhatsApp</a>
                </>
              ) : (
                <>
                  <div className="text-5xl mb-4">📝</div>
                  <h1 className="font-display text-2xl font-semibold mb-3 text-gray-900">Changes noted!</h1>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    We've received your feedback and will make the requested changes. We'll update your demo and send you the new link within a few hours.
                  </p>
                  <a href={`https://wa.me/${process.env.NEXT_PUBLIC_OWNER_WHATSAPP || '2348000000000'}`} target="_blank" rel="noopener noreferrer"
                    className="btn-ghost inline-flex">Message us on WhatsApp</a>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="mb-8">
                <div className="inline-block text-xs font-medium tracking-widest uppercase text-brand-600 mb-2">Demo review</div>
                <h1 className="font-display text-3xl font-semibold text-gray-900 mb-2">What do you think?</h1>
                <p className="text-gray-500 text-sm leading-relaxed">
                  You've seen your website demo. Let us know if you're happy to proceed, or if you'd like any changes — completely free.
                </p>
              </div>

              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm space-y-5">

                {/* Decision buttons */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-3">Your decision *</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => { setDecision('approve'); setError('') }}
                      className={`p-4 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                        decision === 'approve'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}>
                      <div className="text-2xl mb-1">✅</div>
                      <div className="font-semibold">I approve!</div>
                      <div className="text-xs font-normal mt-0.5 opacity-70">Send me the payment link</div>
                    </button>
                    <button
                      onClick={() => { setDecision('changes'); setError('') }}
                      className={`p-4 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                        decision === 'changes'
                          ? 'border-brand-600 bg-brand-50 text-brand-700'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}>
                      <div className="text-2xl mb-1">✏️</div>
                      <div className="font-semibold">Need changes</div>
                      <div className="text-xs font-normal mt-0.5 opacity-70">Free revisions included</div>
                    </button>
                  </div>
                </div>

                {/* Feedback box — shown when changes selected */}
                {decision === 'changes' && (
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Describe the changes you need *</label>
                    <textarea
                      value={feedback}
                      onChange={e => { setFeedback(e.target.value); setError('') }}
                      rows={4}
                      placeholder="e.g. Change the hero color to green, add a testimonials section, update the phone number to 0812..."
                      className="input-field resize-none"
                    />
                  </div>
                )}

                {/* Optional praise / notes */}
                {decision === 'approve' && (
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Any final notes? (optional)</label>
                    <textarea
                      value={feedback}
                      onChange={e => setFeedback(e.target.value)}
                      rows={3}
                      placeholder="e.g. Please use my preferred domain: mybusiness.com.ng"
                      className="input-field resize-none"
                    />
                  </div>
                )}

                {error && <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</p>}

                <button onClick={handleSubmit} disabled={loading || !decision}
                  className="btn-primary w-full justify-center py-3.5 disabled:opacity-50">
                  {loading ? 'Submitting...' : decision === 'approve' ? 'Submit approval ✓' : 'Send feedback'}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Questions? WhatsApp us anytime at{' '}
                  <a href={`https://wa.me/${process.env.NEXT_PUBLIC_OWNER_WHATSAPP || '2348000000000'}`}
                    target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
                    +234 800 000 0000
                  </a>
                </p>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}
