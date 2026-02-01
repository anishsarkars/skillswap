'use client'

import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function SessionPage() {
    const { session, completeSession, clearSession } = useApp()
    const router = useRouter()
    const [rating, setRating] = useState(0)
    const [review, setReview] = useState('')
    const [showRating, setShowRating] = useState(false)

    if (!session) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-white">
                <div className="text-center">
                    <h2 className="text-4xl font-black tracking-tighter uppercase mb-6">No Active Session</h2>
                    <button onClick={() => router.push('/')} className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest">Go Home</button>
                </div>
            </div>
        )
    }

    const isCompleted = session.status === 'completed'

    const handleComplete = () => {
        if (rating === 0) {
            alert('Please select a rating')
            return
        }
        completeSession(rating, review)
        setShowRating(false)
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden selection:bg-blue-500/30">
            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div onClick={() => router.push('/')} className="text-2xl font-black cursor-pointer tracking-tighter uppercase text-white hover:opacity-70 transition-opacity">SkillSwap</div>
                    <button onClick={() => router.push('/swap')} className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">Exit Session</button>
                </div>
            </nav>

            <div className="h-40"></div>

            <div className="container mx-auto px-6 max-w-4xl animate-reveal-up">
                <div className="bg-white/[0.02] backdrop-blur-lg rounded-[64px] p-16 shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>

                    {/* Status Badge */}
                    <div className="mb-12 text-center">
                        <span className={`inline-block px-8 py-2 text-[8px] font-black uppercase tracking-[0.5em] rounded-full border ${isCompleted ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-blue-600/10 text-blue-500 border-blue-600/20 animate-pulse'
                            }`}>
                            {isCompleted ? '✓ Completed' : '⏱ Live Interaction'}
                        </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-20">
                        {/* Left: Session Info */}
                        <div className="space-y-12">
                            <div>
                                <h1 className="text-6xl font-black tracking-[-0.05em] uppercase mb-6 leading-[0.9] text-white">
                                    {session.skill?.name}
                                </h1>
                                <p className="text-white/40 font-medium leading-relaxed text-sm uppercase tracking-wider">{session.skill?.description}</p>
                            </div>

                            <div className="flex items-center gap-6 p-10 bg-white/[0.03] rounded-[48px] border border-white/5 group hover:border-white/20 transition-all duration-700">
                                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center font-black text-2xl shadow-inner group-hover:scale-110 transition-transform">
                                    {session.teacher?.name[0]}
                                </div>
                                <div>
                                    <div className="text-[9px] font-black text-blue-500/60 uppercase tracking-[0.4em] mb-1">Teaching Peer</div>
                                    <div className="text-2xl font-black tracking-tighter text-white">{session.teacher?.name}</div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="text-[9px] font-black text-white/20 uppercase tracking-[0.5em] flex items-center gap-4">
                                    <span>Session Notes</span>
                                    <div className="flex-1 h-px bg-white/5"></div>
                                </div>
                                <div className="p-10 bg-white/[0.02] border border-white/5 rounded-[40px] italic text-white/40 text-sm leading-relaxed">
                                    &quot;{session.notes || 'The interaction space is open for knowledge exchange.'}&quot;
                                </div>
                            </div>
                        </div>

                        {/* Right: Actions */}
                        <div className="flex flex-col justify-center">
                            {!isCompleted ? (
                                <div className="space-y-8">
                                    <div className="p-10 bg-blue-600 rounded-[56px] text-white shadow-[0_40px_80px_rgba(37,99,235,0.2)] relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-transparent"></div>
                                        <div className="relative z-10">
                                            <h3 className="text-xl font-black uppercase tracking-[0.1em] mb-4">Join Interaction</h3>
                                            <p className="text-xs font-medium opacity-70 mb-10 leading-relaxed uppercase tracking-widest">Connect with your peer in the live exchange space.</p>
                                            <a
                                                href={session.meetLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block w-full bg-white text-black font-black py-6 rounded-[24px] text-center hover:bg-white/90 transition-all duration-500 shadow-xl text-[10px] uppercase tracking-[0.3em]"
                                            >
                                                Enter Environment
                                            </a>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setShowRating(true)}
                                        className="w-full bg-transparent border-2 border-white/10 text-white/30 font-black py-6 rounded-[32px] uppercase tracking-[0.4em] text-[10px] hover:border-white hover:text-white transition-all duration-700"
                                    >
                                        Conclude Interaction
                                    </button>
                                </div>
                            ) : (
                                <div className="text-center p-12 bg-white/[0.03] rounded-[64px] border border-white/5">
                                    <div className="text-6xl mb-8">✨</div>
                                    <h3 className="text-4xl font-black uppercase tracking-tighter text-white mb-6">Harmonized</h3>
                                    <p className="text-white/30 font-medium mb-12 leading-relaxed uppercase text-xs tracking-[0.2em]">The knowledge exchange with {session.teacher?.name} has been integrated.</p>
                                    <button
                                        onClick={() => { clearSession(); router.push('/swap'); }}
                                        className="w-full bg-white text-black font-black py-7 rounded-full uppercase tracking-[0.3em] text-[10px] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-2xl shadow-black/50"
                                    >
                                        New Exchange
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Rating Modal */}
            {showRating && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center z-[100] p-6 animate-fade-in">
                    <div className="bg-[#0f0f0f] border border-white/10 rounded-[64px] max-w-md w-full p-16 text-center shadow-[0_0_120px_rgba(0,0,0,0.8)] animate-reveal-up relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

                        <h2 className="text-4xl font-black tracking-[-0.05em] uppercase mb-4 text-white">Experience</h2>
                        <p className="text-white/30 font-medium mb-12 uppercase text-[10px] tracking-[0.3em]">Rate the exchange with {session.teacher?.name}</p>

                        <div className="flex justify-center gap-4 mb-14">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    onClick={() => setRating(star)}
                                    className={`text-5xl transition-all duration-500 ${rating >= star ? 'text-blue-500 scale-125 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]' : 'text-white/5 hover:text-white/10 grayscale hover:grayscale-0'}`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>

                        <textarea
                            value={review}
                            onChange={(e) => setReview(e.target.value)}
                            className="w-full p-8 bg-white/5 border border-white/5 rounded-[40px] text-sm mb-12 focus:ring-1 focus:ring-blue-600 text-white placeholder:text-white/10 transition-all font-medium"
                            placeholder="Integrate your reflections..."
                            rows={4}
                        />

                        <div className="space-y-6">
                            <button
                                onClick={handleComplete}
                                className="w-full bg-white text-black font-black py-7 rounded-full uppercase tracking-[0.3em] text-[10px] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-2xl"
                            >
                                Finalize Interaction
                            </button>
                            <button onClick={() => setShowRating(false)} className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors">Abort</button>
                        </div>
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes reveal-up {
                    from { opacity: 0; transform: translateY(60px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-reveal-up {
                    animation: reveal-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                .animate-fade-in {
                    animation: fade-in 0.8s ease-out forwards;
                }
            `}</style>
        </div >
    )
}
