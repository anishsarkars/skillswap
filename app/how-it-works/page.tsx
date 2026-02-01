'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function HowItWorksPage() {
    const router = useRouter()
    const [activeStep, setActiveStep] = useState(1)

    const steps = [
        {
            id: 1,
            title: "Join the Community",
            description: "Create your campus profile and list the skills you're proud of—whether it's React, Guitar, or French.",
            icon: "🏫"
        },
        {
            id: 2,
            title: "Choose Your Path",
            description: "Decide if you want to teach someone and contribute to the community, or if you're looking to learn something new.",
            icon: "🔄"
        },
        {
            id: 3,
            title: "Find a Peer",
            description: "Browse the marketplace to find students who match what you're looking for. No money, just pure knowledge exchange.",
            icon: "🤝"
        },
        {
            id: 4,
            title: "Send a Request",
            description: "Connect with a teacher or learner by sending a request with a short note about your goals.",
            icon: "✉️"
        },
        {
            id: 5,
            title: "Swap Skills",
            description: "Once accepted, join a live Google Meet session. Teach what you know, or learn what you don't.",
            icon: "🎥"
        },
        {
            id: 6,
            title: "Build Your Reputation",
            description: "After the session, rate your peer! High-rated members become top contributors in the campus economy.",
            icon: "✨"
        }
    ]

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white pb-32 selection:bg-blue-500/30 overflow-x-hidden">
            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div onClick={() => router.push('/')} className="text-2xl font-black cursor-pointer tracking-tighter uppercase text-white hover:opacity-70 transition-opacity">SkillSwap</div>
                    <button onClick={() => router.push('/swap')} className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">Skip to Swap</button>
                </div>
            </nav>

            <div className="h-40"></div>

            <main className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-32">
                    <div className="text-blue-500 font-black text-[10px] uppercase tracking-[0.5em] mb-4 animate-reveal-up">Fundamentals</div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-[-0.05em] uppercase mb-8 leading-[0.8] animate-reveal-up" style={{ animationDelay: '0.1s' }}>
                        The <span className="text-blue-600">Swap</span> Protocol.
                    </h1>
                    <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8 animate-reveal-up" style={{ animationDelay: '0.2s' }}></div>
                    <p className="text-sm md:text-base text-white/30 font-black uppercase tracking-[0.3em] max-w-2xl mx-auto animate-reveal-up leading-relaxed" style={{ animationDelay: '0.3s' }}>
                        Six steps to mastering the peer-to-peer campus economy. <br />
                        No currency. Just collective intelligence.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
                    {steps.map((step, idx) => (
                        <div
                            key={step.id}
                            className="bg-white/[0.02] backdrop-blur-md rounded-[56px] p-12 border border-white/5 hover:border-white/20 transition-all duration-700 group animate-reveal-up relative overflow-hidden"
                            style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                        >
                            <div className="absolute -right-8 -top-8 text-9xl opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-1000 -rotate-12 group-hover:rotate-0">{step.icon}</div>

                            <div className="text-5xl mb-10 group-hover:scale-110 transition-transform origin-left">{step.icon}</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/60 mb-3 group-hover:text-blue-500 transition-colors">Phase 0{step.id}</div>
                            <h3 className="text-2xl font-black tracking-tighter uppercase mb-6 text-white group-hover:text-blue-400 transition-colors">{step.title}</h3>
                            <p className="text-white/30 font-medium leading-relaxed text-sm tracking-tight uppercase group-hover:text-white/50 transition-colors">
                                {step.description.replace('marketplace', 'swap space')}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center animate-reveal-up" style={{ animationDelay: '1.2s' }}>
                    <button
                        onClick={() => router.push('/swap')}
                        className="group relative inline-flex items-center justify-center px-16 py-8 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-[0_30px_90px_rgba(0,0,0,0.6)]"
                    >
                        <span className="relative z-10">Initiate First Swap</span>
                        <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700"></div>
                    </button>
                </div>
            </main>

            <style jsx>{`
                @keyframes reveal-up {
                    from { opacity: 0; transform: translateY(50px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-reveal-up {
                    animation: reveal-up 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    )
}
