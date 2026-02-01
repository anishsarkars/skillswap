'use client'

import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Home() {
    const { currentUser, skills } = useApp()
    const router = useRouter()

    return (
        <div className="min-h-screen bg-[#0a0a0a] selection:bg-blue-500/30 text-white overflow-x-hidden">
            {/* Premium Sticky Navigation */}
            <nav className="fixed top-0 left-0 w-full z-50 transition-all border-b border-white/5 bg-black/20 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <div
                        onClick={() => router.push('/')}
                        className="text-2xl font-black cursor-pointer tracking-tighter hover:opacity-70 transition-opacity text-white"
                    >
                        SkillSwap
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => router.push('/swap')}
                            className="text-[10px] font-black text-white/50 hover:text-white transition-colors uppercase tracking-[0.3em]"
                        >
                            Swap
                        </button>
                        <button
                            onClick={() => router.push('/how-it-works')}
                            className="text-[10px] font-black text-white/50 hover:text-white transition-colors uppercase tracking-[0.2em]"
                        >
                            How it works
                        </button>
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg overflow-hidden cursor-pointer hover:scale-110 transition-transform flex items-center justify-center text-white font-black text-xs">
                            {currentUser.name[0]}
                        </div>
                    </div>
                </div>
            </nav>

            <div className="h-20"></div> {/* Spacer for fixed nav */}

            {/* Hero Section - Cinematic & Premium */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white">
                {/* Cinematic Bokeh Background with Grain */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
                    <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] bg-blue-600/10 rounded-full blur-[140px] animate-pulse-slow"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[70vw] h-[70vw] bg-purple-600/10 rounded-full blur-[160px] animate-pulse-slow-reverse"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-orange-500/5 rounded-full blur-[200px] animate-pulse-slow"></div>

                    {/* Dark Overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
                </div>

                <div className="container relative z-10 px-6 mx-auto text-center">
                    <div className="max-w-5xl mx-auto">
                        {/* Eyebrow Label Style */}
                        <div className="animate-reveal-up mb-16" style={{ animationDelay: '0.1s' }}>
                            <div className="inline-flex flex-col items-center">
                                <span className="text-[10px] font-black uppercase tracking-[0.6em] text-white/30 mb-3 block">SkillSwap Campus</span>
                                <div className="h-px w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                            </div>
                        </div>

                        {/* Massive Cinematic Text - Refined size */}
                        <div className="relative mb-16 animate-reveal-up" style={{ animationDelay: '0.2s' }}>
                            <h1 className="text-[12vw] leading-[0.8] font-black tracking-[-0.08em] uppercase text-white inline-block drop-shadow-[0_0_80px_rgba(255,255,255,0.15)] selection:text-blue-500">
                                EVOLVE
                            </h1>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/[0.02] blur-[120px] -z-10"></div>
                            <div className="text-[2.5vw] md:text-[1.2vw] font-black tracking-[1em] uppercase text-blue-500/80 mt-8 animate-pulse-gentle">
                                EXCHANGE KNOWLEDGE
                            </div>
                        </div>

                        {/* Content Description */}
                        <div className="animate-reveal-up max-w-2xl mx-auto mb-20" style={{ animationDelay: '0.4s' }}>
                            <p className="text-[10px] md:text-xs text-white/30 font-black leading-loose tracking-[0.4em] uppercase max-w-lg mx-auto">
                                Deep collaboration for the modern student. <br />
                                Trade your expertise, build your future.
                            </p>
                        </div>

                        {/* Premium Button */}
                        <div className="animate-reveal-up" style={{ animationDelay: '0.6s' }}>
                            <button
                                onClick={() => router.push('/swap')}
                                className="group relative inline-flex items-center justify-center px-14 py-6 bg-white text-black rounded-full font-black text-[10px] uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all duration-700 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
                            >
                                <span className="relative z-10">Get Started</span>
                                <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700"></div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom decorative line - Faded */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
            </section>

            {/* Featured Skills Section - Dark Cinematic */}
            <section className="py-40 bg-[#0a0a0a] relative overflow-hidden">
                {/* Subtle background glow */}
                <div className="absolute top-1/2 left-0 w-[40vw] h-[40vw] bg-blue-600/5 rounded-full blur-[120px]"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div className="max-w-xl">
                            <div className="text-blue-500 font-black text-[10px] uppercase tracking-[0.5em] mb-4">The Exchange</div>
                            <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-white mb-6">Trending Skills</h2>
                            <p className="text-white/40 font-medium text-lg leading-relaxed">
                                See what your peers are teaching right now on campus. <br />
                                The next generation of learning starts here.
                            </p>
                        </div>
                        <button
                            onClick={() => router.push('/swap')}
                            className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-full transition-all"
                        >
                            <span className="text-white font-black text-[10px] uppercase tracking-[0.2em]">View All Skills</span>
                            <span className="text-white group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {skills.slice(0, 3).map((skill) => (
                            <div key={skill.id} className="group relative bg-white/[0.03] backdrop-blur-sm rounded-[40px] p-10 border border-white/5 hover:border-white/20 transition-all duration-700 flex flex-col h-full overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600/0 via-blue-600/50 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                <div className="mb-8 flex justify-between items-start">
                                    <span className="inline-block px-4 py-1.5 text-[8px] font-black uppercase tracking-[0.2em] bg-white/5 text-white/40 rounded-full border border-white/10">
                                        {skill.category}
                                    </span>
                                    <div className="text-yellow-500 font-bold text-[10px] tracking-widest">★ {skill.rating}</div>
                                </div>

                                <h3 className="text-2xl font-black tracking-tighter mb-4 uppercase text-white group-hover:text-blue-400 transition-colors leading-tight">
                                    {skill.name}
                                </h3>

                                <p className="text-white/30 text-sm mb-12 line-clamp-2 font-medium leading-relaxed">
                                    {skill.description}
                                </p>

                                <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center font-black text-[10px]">
                                            {skill.teacher.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div className="text-[9px] font-black uppercase tracking-[0.1em] text-white">{skill.teacher}</div>
                                            <div className="text-[8px] font-black uppercase tracking-[0.2em] text-white/20">Mentor</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => router.push('/swap')}
                                        className="text-[8px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors"
                                    >
                                        Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section - High Contrast */}
            <section className="py-40 bg-[#070707] border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
                        <div className="text-center group">
                            <div className="text-8xl md:text-9xl font-black mb-4 tracking-tighter text-white opacity-20 group-hover:opacity-100 transition-opacity duration-1000">2.5k</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500">Active Members</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-8xl md:text-9xl font-black mb-4 tracking-tighter text-white opacity-20 group-hover:opacity-100 transition-opacity duration-1000">500+</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500">Skills Shared</div>
                        </div>
                        <div className="text-center group">
                            <div className="text-8xl md:text-9xl font-black mb-4 tracking-tighter text-white opacity-20 group-hover:opacity-100 transition-opacity duration-1000">100%</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500">Peer Powered</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Dark Cinematic */}
            <section className="py-60 bg-[#0a0a0a] text-center relative overflow-hidden">
                {/* Subtle glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-blue-600/5 rounded-full blur-[140px] -z-0"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-blue-500 font-black text-[10px] uppercase tracking-[0.6em] mb-12">Final Step</div>
                    <h2 className="text-[10vw] font-black tracking-[-0.05em] leading-[0.8] uppercase mb-20 text-white selection:text-blue-500">
                        Ready to <br />
                        <span className="text-blue-600">Exchange?</span>
                    </h2>
                    <button
                        onClick={() => router.push('/swap')}
                        className="group relative inline-flex items-center justify-center px-16 py-8 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.4em] hover:bg-blue-600 hover:text-white transition-all duration-700 shadow-[0_30px_90px_rgba(0,0,0,0.8)]"
                    >
                        <span className="relative z-10">Get Started</span>
                        <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700"></div>
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#0a0a0a] py-24 border-t border-white/5">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-12">
                        <div className="text-2xl font-black tracking-tighter text-white uppercase">SkillSwap</div>
                        <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                            <a href="#" className="hover:text-white transition-colors">Campus</a>
                        </div>
                    </div>
                    <div className="mt-20 text-center">
                        <p className="text-[9px] font-black text-white/10 uppercase tracking-[0.4em]">
                            © 2026 SkillSwap. Built for the modern student.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

// Global reveal styles
if (typeof document !== 'undefined') {
    const styles = `
        @keyframes reveal-up {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
            0%, 100% { transform: scale(1); opacity: 0.1; }
            50% { transform: scale(1.1); opacity: 0.15; }
        }
        @keyframes pulse-gentle {
            0%, 100% { opacity: 0.4; transform: translateY(0); }
            50% { opacity: 0.8; transform: translateY(-5px); }
        }
        .animate-reveal-up {
            animation: reveal-up 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            opacity: 0;
        }
        .animate-pulse-slow {
            animation: pulse-slow 15s ease-in-out infinite;
        }
        .animate-pulse-slow-reverse {
            animation: pulse-slow 18s ease-in-out infinite reverse;
        }
        .animate-pulse-gentle {
            animation: pulse-gentle 4s ease-in-out infinite;
        }
    `
    const styleSheet = document.createElement("style")
    styleSheet.innerText = styles
    document.head.appendChild(styleSheet)
}
