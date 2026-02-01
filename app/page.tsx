'use client'

import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Home() {
    const { currentUser, skills, bookSession } = useApp()
    const router = useRouter()
    const [showNotification, setShowNotification] = useState(false)
    const [bookingStatus, setBookingStatus] = useState<'pending' | 'approved' | 'rejected'>('pending')
    const [selectedSkill, setSelectedSkill] = useState<any>(null)
    const [meetLink, setMeetLink] = useState('')

    const handleBookSession = (skill: any) => {
        if (currentUser.credits < skill.cost) {
            alert('Not enough credits! Teach a skill to earn more credits.')
            return
        }

        setSelectedSkill(skill)
        setShowNotification(true)
        setBookingStatus('pending')

        // Simulate approval/rejection (70% approve, 30% reject)
        setTimeout(() => {
            const isApproved = Math.random() > 0.3
            setBookingStatus(isApproved ? 'approved' : 'rejected')

            if (isApproved) {
                // Generate random meet link
                const meetId = Math.random().toString(36).substring(7)
                setMeetLink(`https://meet.google.com/${meetId}`)
                bookSession(skill)
            }
        }, 2000)
    }

    const handleProceedToSession = () => {
        setShowNotification(false)
        router.push('/session')
    }

    const handleCloseNotification = () => {
        setShowNotification(false)
        setSelectedSkill(null)
        setMeetLink('')
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Notification Modal */}
            {showNotification && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
                        {bookingStatus === 'pending' && (
                            <>
                                <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                <h3 className="text-2xl font-bold text-center mb-2">Requesting Session...</h3>
                                <p className="text-center text-gray-600">
                                    Waiting for {selectedSkill?.teacher} to approve
                                </p>
                            </>
                        )}

                        {bookingStatus === 'approved' && (
                            <>
                                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-center mb-2">Session Approved!</h3>
                                <p className="text-center text-gray-600 mb-4">
                                    {selectedSkill?.teacher} has accepted your request
                                </p>

                                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                                    <p className="text-sm font-medium text-gray-700 mb-2">Meet Link:</p>
                                    <a
                                        href={meetLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:text-blue-700 font-medium break-all text-sm"
                                    >
                                        {meetLink}
                                    </a>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={handleProceedToSession}
                                        className="btn btn-primary flex-1"
                                    >
                                        Go to Session
                                    </button>
                                    <button
                                        onClick={handleCloseNotification}
                                        className="btn btn-secondary"
                                    >
                                        Close
                                    </button>
                                </div>
                            </>
                        )}

                        {bookingStatus === 'rejected' && (
                            <>
                                <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                                    <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-center mb-2">Session Declined</h3>
                                <p className="text-center text-gray-600 mb-6">
                                    {selectedSkill?.teacher} is not available at this time. Try another skill!
                                </p>

                                <button
                                    onClick={handleCloseNotification}
                                    className="btn btn-primary w-full"
                                >
                                    Browse Other Skills
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="border-b border-gray-100">
                <div className="container py-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold tracking-tight">SkillSwap</h2>
                    <div className="credits-badge">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                        </svg>
                        <span>Credits: {currentUser.credits}</span>
                    </div>
                </div>
            </header>

            {/* Hero Section - Premium Big Company Style */}
            <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
                <div className="container py-24 md:py-32">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-8">
                            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                            <span className="text-sm font-semibold text-blue-700">The future of skill exchange</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="mb-6 leading-tight" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: '-0.03em' }}>
                            Learn a skill.<br />
                            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                                Pay with your skill.
                            </span>
                        </h1>

                        {/* Subtext */}
                        <p className="text-xl md:text-2xl mb-4 font-light" style={{ color: '#4B5563', lineHeight: '1.5' }}>
                            Teach once. Earn credits. Learn anything.
                        </p>

                        <p className="text-base md:text-lg mb-12 max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
                            Join thousands of students exchanging skills in a trusted, credit-based marketplace.
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap justify-center gap-8 md:gap-12 pt-8 border-t border-gray-200">
                            <div>
                                <div className="text-3xl md:text-4xl font-bold mb-1">2,500+</div>
                                <div className="text-sm text-gray-600">Active Students</div>
                            </div>
                            <div>
                                <div className="text-3xl md:text-4xl font-bold mb-1">500+</div>
                                <div className="text-sm text-gray-600">Skills Available</div>
                            </div>
                            <div>
                                <div className="text-3xl md:text-4xl font-bold mb-1">10K+</div>
                                <div className="text-sm text-gray-600">Sessions Completed</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                    <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                </div>
            </section>

            {/* Skills Grid */}
            <section className="section bg-white">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="mb-4">Available Skills</h2>
                        <p className="text-lg text-gray-600">Browse and book sessions with expert students</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skill) => (
                            <div key={skill.id} className="card">
                                {/* Category Badge */}
                                <div className="mb-3">
                                    <span className="inline-block px-3 py-1 text-sm font-medium bg-gray-100 rounded-full">
                                        {skill.category}
                                    </span>
                                </div>

                                {/* Skill Name */}
                                <h3 className="mb-2" style={{ fontSize: '1.25rem' }}>
                                    {skill.name}
                                </h3>

                                {/* Description */}
                                <p className="mb-4 text-sm" style={{ color: '#6B7280' }}>
                                    {skill.description}
                                </p>

                                {/* Teacher Info */}
                                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                                        {skill.teacher.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-medium text-sm">{skill.teacher}</div>
                                        <div className="flex items-center gap-1">
                                            <div className="stars text-sm">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i}>
                                                        {i < Math.floor(skill.rating) ? '★' : '☆'}
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="text-sm font-medium ml-1">{skill.rating}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Cost & Book Button */}
                                <div className="flex items-center justify-between">
                                    <div className="font-bold text-lg">{skill.cost} credits</div>
                                    <button
                                        onClick={() => handleBookSession(skill)}
                                        className="btn btn-primary"
                                        style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem' }}
                                    >
                                        Book Session
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 py-8 mt-16">
                <div className="container text-center">
                    <p className="text-sm" style={{ color: '#6B7280' }}>
                        © 2026 SkillSwap. Hackathon Demo Prototype.
                    </p>
                </div>
            </footer>
        </div>
    )
}
