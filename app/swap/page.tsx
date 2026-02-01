'use client'

import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function SwapPage() {
    const { currentUser, skills, bookSession } = useApp()
    const router = useRouter()

    const [userChoice, setUserChoice] = useState<'teach' | 'learn' | null>(null)
    const [showNotification, setShowNotification] = useState(false)
    const [bookingStatus, setBookingStatus] = useState<'pending' | 'approved' | 'rejected'>('pending')
    const [isProcessing, setIsProcessing] = useState(false)
    const [selectedSkill, setSelectedSkill] = useState<any>(null)
    const [meetLink, setMeetLink] = useState('')
    const [bookingNote, setBookingNote] = useState('Hey, I want to learn this skill!')
    const [selectedTimeSlot, setSelectedTimeSlot] = useState('')

    const timeSlots = [
        'Today, 4:00 PM',
        'Today, 6:00 PM',
        'Tomorrow, 10:00 AM',
        'Tomorrow, 2:00 PM'
    ]

    const handleBookSession = (skill: any) => {
        setSelectedSkill(skill)
        setShowNotification(true)
        setBookingStatus('pending')
        setIsProcessing(false)
        setSelectedTimeSlot('') // Reset slot
    }

    const handleConfirmBooking = () => {
        if (!selectedTimeSlot) {
            alert('Please select a time slot first')
            return
        }

        setIsProcessing(true)

        // Simulate approval/rejection (80% approve)
        setTimeout(() => {
            const isApproved = Math.random() > 0.2
            setBookingStatus(isApproved ? 'approved' : 'rejected')
            setIsProcessing(false)

            if (isApproved) {
                const meetId = Math.random().toString(36).substring(7)
                setMeetLink(`https://meet.google.com/${meetId}`)
                bookSession(selectedSkill, bookingNote, selectedTimeSlot)
            }
        }, 2000)
    }

    const handleProceedToSession = () => {
        setShowNotification(false)
        router.push('/session')
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
            {/* Nav */}
            <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div onClick={() => router.push('/')} className="text-2xl font-black cursor-pointer tracking-tighter uppercase text-white hover:opacity-70 transition-opacity">SkillSwap</div>
                    <div className="flex items-center gap-8">
                        <button onClick={() => router.push('/how-it-works')} className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-colors">How it works</button>
                        <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-lg flex items-center justify-center text-white font-black text-xs">{currentUser.name[0]}</div>
                    </div>
                </div>
            </nav>

            <div className="h-32"></div>

            <main className="container mx-auto px-6 pb-32">
                {/* Header */}
                <div className="mb-24 text-center">
                    <div className="text-blue-500 font-black text-[10px] uppercase tracking-[0.5em] mb-4 animate-reveal-up">Collaboration</div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-[-0.05em] uppercase mb-8 animate-reveal-up" style={{ animationDelay: '0.1s' }}>
                        Knowledge <span className="text-blue-600">Swap</span>
                    </h1>
                    <div className="h-px w-full max-w-md mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8 animate-reveal-up" style={{ animationDelay: '0.2s' }}></div>
                    <p className="text-white/40 font-medium text-lg tracking-tight uppercase animate-reveal-up" style={{ animationDelay: '0.3s' }}>
                        Connect with peers and trade what you know. <br />
                        No currency needed. Just expertise.
                    </p>
                </div>

                {/* Path Selector */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24 max-w-4xl mx-auto animate-reveal-up" style={{ animationDelay: '0.4s' }}>
                    <button
                        onClick={() => setUserChoice('teach')}
                        className={`group p-10 rounded-[40px] border transition-all text-left relative overflow-hidden backdrop-blur-sm ${userChoice === 'teach' ? 'border-blue-600 bg-blue-600/10' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'}`}
                    >
                        <div className="text-5xl mb-6 group-hover:scale-110 transition-transform inline-block">👨‍🏫</div>
                        <div className="font-black text-[10px] tracking-[0.4em] uppercase text-white/40 mb-2">Option A</div>
                        <div className="font-black text-3xl tracking-tighter uppercase text-white mb-2">I want to teach</div>
                        <div className={`text-xs font-black tracking-widest uppercase ${userChoice === 'teach' ? 'text-blue-500' : 'text-white/20'}`}>Share your expertise</div>
                        {userChoice === 'teach' && <div className="absolute top-10 right-10 text-blue-500 font-bold">●</div>}
                    </button>

                    <button
                        onClick={() => setUserChoice('learn')}
                        className={`group p-10 rounded-[40px] border transition-all text-left relative overflow-hidden backdrop-blur-sm ${userChoice === 'learn' ? 'border-blue-600 bg-blue-600/10' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'}`}
                    >
                        <div className="text-5xl mb-6 group-hover:scale-110 transition-transform inline-block">🎓</div>
                        <div className="font-black text-[10px] tracking-[0.4em] uppercase text-white/40 mb-2">Option B</div>
                        <div className="font-black text-3xl tracking-tighter uppercase text-white mb-2">I want to learn</div>
                        <div className={`text-xs font-black tracking-widest uppercase ${userChoice === 'learn' ? 'text-blue-500' : 'text-white/20'}`}>Expand your horizons</div>
                        {userChoice === 'learn' && <div className="absolute top-10 right-10 text-blue-500 font-bold">●</div>}
                    </button>
                </div>

                {/* Faded Divider */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-24"></div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-reveal-up" style={{ animationDelay: '0.5s' }}>
                    {skills.filter(s => userChoice === 'teach' ? !s.isTeaching : userChoice === 'learn' ? s.isTeaching : true).map((skill) => (
                        <div key={skill.id} className="group relative bg-white/[0.02] backdrop-blur-md rounded-[48px] p-12 border border-white/5 hover:border-white/20 transition-all duration-700 flex flex-col h-full overflow-hidden">
                            <div className="absolute -right-8 -top-8 text-[12rem] opacity-[0.02] group-hover:opacity-[0.05] transition-all duration-1000 -rotate-12 group-hover:rotate-0 pointer-events-none">
                                {skill.category === 'Development' ? '💻' : skill.category === 'Design' ? '🎨' : '📚'}
                            </div>

                            <div className="mb-10 flex justify-between items-start">
                                <span className="inline-block px-4 py-1.5 text-[8px] font-black uppercase tracking-[0.3em] bg-white/5 text-white/40 rounded-full border border-white/10">
                                    {skill.category}
                                </span>
                                <div className="text-yellow-500 font-bold text-[10px] tracking-widest">★ {skill.rating}</div>
                            </div>

                            <h3 className="text-3xl font-black tracking-tighter mb-6 leading-tight group-hover:text-blue-400 transition-colors uppercase text-white">
                                {skill.name}
                            </h3>

                            <p className="text-white/30 text-sm mb-12 line-clamp-3 font-medium leading-relaxed tracking-tight">
                                {skill.description}
                            </p>

                            <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center font-black text-xs shadow-inner">
                                        {skill.teacher.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase tracking-[0.1em] text-white">{skill.teacher}</div>
                                        <div className="text-[8px] font-black uppercase tracking-[0.2em] text-white/20">Mentor</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleBookSession(skill)}
                                    className="relative group/btn overflow-hidden bg-white text-black px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all duration-500 shadow-xl shadow-black/50"
                                >
                                    <span className="relative z-10 font-black">Exchange</span>
                                    <div className="absolute inset-0 bg-blue-500 scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500"></div>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Notification Modal - Dark Glassmorphism */}
            {showNotification && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[100] p-6 animate-fade-in">
                    <div className="bg-[#0f0f0f] border border-white/10 rounded-[64px] max-w-xl w-full p-16 shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-reveal-up overflow-hidden relative">
                        {/* Background Glow */}
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>

                        {bookingStatus === 'pending' && (
                            <div className="text-center relative z-10">
                                {isProcessing ? (
                                    <>
                                        <div className="relative w-24 h-24 mx-auto mb-12">
                                            <div className="absolute inset-0 border-[8px] border-blue-600/10 rounded-full"></div>
                                            <div className="absolute inset-0 border-[8px] border-blue-600 border-t-transparent rounded-full animate-spin shadow-[0_0_30px_rgba(37,99,235,0.3)]"></div>
                                        </div>
                                        <h3 className="text-4xl font-black tracking-tighter uppercase mb-6 text-white">Seeking Balance</h3>
                                        <p className="text-white/40 font-medium tracking-wide uppercase text-xs leading-loose">Waiting for {selectedSkill?.teacher} to accept the flow...</p>
                                    </>
                                ) : (
                                    <>
                                        <div className="w-20 h-20 mx-auto mb-10 bg-white/5 rounded-full flex items-center justify-center text-4xl border border-white/10">✨</div>
                                        <h3 className="text-4xl font-black tracking-tighter uppercase mb-2 text-white">Connect Flow</h3>
                                        <p className="text-white/40 font-medium mb-12 uppercase text-[10px] tracking-[0.3em]">Choose your moment with {selectedSkill?.teacher}</p>

                                        <div className="space-y-10 mb-16 text-left">
                                            <div>
                                                <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
                                                    <span>Available Moments</span>
                                                    <div className="flex-1 h-px bg-white/5"></div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {timeSlots.map(slot => (
                                                        <button
                                                            key={slot}
                                                            onClick={() => setSelectedTimeSlot(slot)}
                                                            className={`p-5 rounded-3xl text-[10px] font-black uppercase tracking-widest border transition-all duration-500 ${selectedTimeSlot === slot ? 'bg-blue-600 border-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]' : 'bg-white/5 border-white/5 text-white/30 hover:border-white/20 hover:text-white'}`}
                                                        >
                                                            {slot}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
                                                    <span>Intent</span>
                                                    <div className="flex-1 h-px bg-white/5"></div>
                                                </div>
                                                <textarea
                                                    value={bookingNote}
                                                    onChange={(e) => setBookingNote(e.target.value)}
                                                    className="w-full p-8 bg-white/5 border border-white/5 rounded-[32px] text-sm focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all font-medium text-white placeholder:text-white/10"
                                                    rows={3}
                                                    placeholder="Tell them what you want to achieve..."
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-6">
                                            <button
                                                onClick={handleConfirmBooking}
                                                disabled={!selectedTimeSlot}
                                                className={`w-full font-black py-7 rounded-full uppercase tracking-[0.3em] text-xs transition-all duration-700 ${selectedTimeSlot ? 'bg-white text-black hover:bg-blue-600 hover:text-white shadow-2xl' : 'bg-white/5 text-white/10 cursor-not-allowed border border-white/5'}`}
                                            >
                                                Initiate Exchange
                                            </button>
                                            <button
                                                onClick={() => setShowNotification(false)}
                                                className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors"
                                            >
                                                Back to Space
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )}

                        {bookingStatus === 'approved' && (
                            <div className="text-center relative z-10">
                                <div className="w-24 h-24 mx-auto mb-10 bg-blue-600/10 rounded-full flex items-center justify-center text-5xl border border-blue-600/20 shadow-[0_0_50px_rgba(37,99,235,0.2)]">🗓️</div>
                                <h3 className="text-5xl font-black tracking-tighter uppercase mb-4 text-white">Harmonized!</h3>
                                <div className="mb-10 bg-white/5 p-8 rounded-[40px] border border-white/5 inline-block">
                                    <div className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em] mb-3">Moment Locked</div>
                                    <div className="text-2xl font-black text-white">{selectedTimeSlot}</div>
                                </div>
                                <p className="text-white/40 font-medium mb-12 leading-loose uppercase text-xs tracking-wider">
                                    The connection is established. <br />
                                    {selectedSkill?.teacher} is ready for the exchange.
                                </p>
                                <button
                                    onClick={handleProceedToSession}
                                    className="w-full bg-blue-600 text-white font-black py-7 rounded-full uppercase tracking-[0.3em] text-xs hover:bg-blue-700 transition-all shadow-[0_0_40px_rgba(37,99,235,0.4)]"
                                >
                                    Enter Session
                                </button>
                            </div>
                        )}

                        {bookingStatus === 'rejected' && (
                            <div className="text-center relative z-10">
                                <div className="w-24 h-24 mx-auto mb-10 bg-white/5 rounded-full flex items-center justify-center text-5xl border border-white/10">🌑</div>
                                <h3 className="text-5xl font-black tracking-tighter uppercase mb-6 text-white">Out of Sync</h3>
                                <p className="text-white/40 font-medium mb-12 leading-loose uppercase text-xs tracking-widest">
                                    The alignment isn't right this time. <br />
                                    The universe has other paths for you.
                                </p>
                                <button
                                    onClick={() => setShowNotification(false)}
                                    className="w-full bg-white text-black font-black py-7 rounded-full uppercase tracking-[0.3em] text-xs hover:bg-blue-600 hover:text-white transition-all"
                                >
                                    Try Another Connection
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style jsx>{`
                @keyframes reveal-up {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-reveal-up {
                    animation: reveal-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    opacity: 0;
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    )
}
