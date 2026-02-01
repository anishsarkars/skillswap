'use client'

import { useApp } from '@/lib/store'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function SessionPage() {
    const { session, currentUser, completeSession, clearSession } = useApp()
    const router = useRouter()
    const [rating, setRating] = useState(5)
    const [review, setReview] = useState('')
    const [showRating, setShowRating] = useState(false)

    if (!session) {
        router.push('/')
        return null
    }

    const handleComplete = () => {
        if (session.status === 'completed') {
            return
        }
        setShowRating(true)
    }

    const handleSubmitRating = () => {
        completeSession(rating, review)
    }

    const handleBackToMarketplace = () => {
        clearSession()
        router.push('/')
    }

    const isCompleted = session.status === 'completed'

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="border-b border-gray-200">
                <div className="container py-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">SkillSwap</h2>
                    <div className="credits-badge">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                        </svg>
                        <span>Credits: {currentUser.credits}</span>
                    </div>
                </div>
            </header>

            {/* Session Content */}
            <section className="section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    {/* Session Card */}
                    <div className="card" style={{ padding: '2rem' }}>
                        {/* Status Badge */}
                        <div className="mb-6">
                            <span className={`inline-block px-4 py-2 text-sm font-semibold rounded-full ${isCompleted
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                {isCompleted ? '✓ Completed' : '⏱ Scheduled'}
                            </span>
                        </div>

                        {/* Skill Info */}
                        <h2 className="mb-2">{session.skill?.name}</h2>
                        <p className="mb-8" style={{ color: '#6B7280' }}>
                            {session.skill?.description}
                        </p>

                        {/* Participants */}
                        <div className="grid md:grid-cols-2 gap-6 mb-8">
                            {/* Teacher */}
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <div className="text-sm font-medium mb-3" style={{ color: '#6B7280' }}>
                                    TEACHER
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                                        {session.teacher?.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{session.teacher?.name}</div>
                                        <div className="text-sm" style={{ color: '#6B7280' }}>
                                            Rating: {session.teacher?.rating} ★
                                        </div>
                                    </div>
                                </div>
                                {isCompleted && (
                                    <div className="mt-3 pt-3 border-t border-gray-200 text-sm font-medium text-green-600">
                                        +{session.skill?.cost} credits earned
                                    </div>
                                )}
                            </div>

                            {/* Learner */}
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <div className="text-sm font-medium mb-3" style={{ color: '#6B7280' }}>
                                    LEARNER
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                                        {session.learner.name[0]}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{session.learner.name}</div>
                                        <div className="text-sm" style={{ color: '#6B7280' }}>
                                            Rating: {session.learner.rating} ★
                                        </div>
                                    </div>
                                </div>
                                {isCompleted && (
                                    <div className="mt-3 pt-3 border-t border-gray-200 text-sm font-medium text-red-600">
                                        -{session.skill?.cost} credits spent
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Session Notes */}
                        <div className="mb-8">
                            <div className="text-sm font-medium mb-3" style={{ color: '#6B7280' }}>
                                SESSION NOTES
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="text-sm" style={{ color: '#6B7280' }}>
                                    {isCompleted
                                        ? '✓ Session completed successfully! Credits have been transferred.'
                                        : '📅 Session scheduled. Click "Mark Session Completed" when done.'}
                                </p>
                            </div>
                        </div>

                        {/* Rating Section (shown after completion) */}
                        {showRating && !isCompleted && (
                            <div className="mb-8 p-6 bg-blue-50 rounded-xl">
                                <h3 className="mb-4" style={{ fontSize: '1.25rem' }}>Rate this session</h3>

                                {/* Star Rating */}
                                <div className="mb-4">
                                    <div className="flex gap-2 mb-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => setRating(star)}
                                                className="text-3xl transition-all"
                                                style={{ color: star <= rating ? '#FFC107' : '#E5E7EB' }}
                                            >
                                                ★
                                            </button>
                                        ))}
                                    </div>
                                    <div className="text-sm font-medium">{rating} out of 5 stars</div>
                                </div>

                                {/* Review Text */}
                                <div className="mb-4">
                                    <label className="block text-sm font-medium mb-2">
                                        Review (optional)
                                    </label>
                                    <textarea
                                        value={review}
                                        onChange={(e) => setReview(e.target.value)}
                                        className="w-full p-3 border border-gray-300 rounded-lg resize-none"
                                        rows={3}
                                        placeholder="Share your experience..."
                                    />
                                </div>

                                <button
                                    onClick={handleSubmitRating}
                                    className="btn btn-primary w-full"
                                >
                                    Submit Rating & Complete
                                </button>
                            </div>
                        )}

                        {/* Completed Review Display */}
                        {isCompleted && session.rating && (
                            <div className="mb-8 p-6 bg-green-50 rounded-xl">
                                <h3 className="mb-3" style={{ fontSize: '1.25rem' }}>Your Review</h3>
                                <div className="flex gap-1 mb-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className="text-2xl"
                                            style={{ color: star <= session.rating! ? '#FFC107' : '#E5E7EB' }}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                {session.review && (
                                    <p className="text-sm" style={{ color: '#6B7280' }}>
                                        {session.review}
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-4">
                            {!isCompleted && !showRating && (
                                <button
                                    onClick={handleComplete}
                                    className="btn btn-primary flex-1"
                                >
                                    Mark Session Completed
                                </button>
                            )}

                            {isCompleted && (
                                <button
                                    onClick={handleBackToMarketplace}
                                    className="btn btn-primary flex-1"
                                >
                                    ← Back to Marketplace
                                </button>
                            )}

                            {!isCompleted && (
                                <button
                                    onClick={handleBackToMarketplace}
                                    className="btn btn-secondary"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
