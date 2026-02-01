'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Mock user state - in production, this would come from auth context
    const isAuthenticated = false
    const userCredits = 50

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
            <nav className="container-custom">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="w-8 h-8 bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-muted)] rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                            <span className="text-white font-bold text-lg">S</span>
                        </div>
                        <span className="text-xl font-semibold text-gradient">SkillSwap</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/skills" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium">
                            Browse Skills
                        </Link>
                        <Link href="/sessions" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium">
                            My Sessions
                        </Link>
                        <Link href="/dashboard" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium">
                            Dashboard
                        </Link>
                    </div>

                    {/* Auth Section */}
                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-[var(--accent-muted)] bg-opacity-10 rounded-full">
                                    <svg className="w-4 h-4 text-[var(--accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="font-semibold text-[var(--accent-primary)]">{userCredits}</span>
                                </div>
                                <Link href="/profile" className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-muted)] flex items-center justify-center text-white font-medium hover:scale-105 transition-transform">
                                    JD
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="btn btn-ghost text-sm">
                                    Log In
                                </Link>
                                <Link href="/signup" className="btn btn-primary text-sm">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-[var(--border-light)] animate-fade-in">
                        <div className="flex flex-col space-y-3">
                            <Link href="/skills" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium py-2">
                                Browse Skills
                            </Link>
                            <Link href="/sessions" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium py-2">
                                My Sessions
                            </Link>
                            <Link href="/dashboard" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors font-medium py-2">
                                Dashboard
                            </Link>
                            {!isAuthenticated && (
                                <div className="flex flex-col space-y-2 pt-2">
                                    <Link href="/login" className="btn btn-ghost text-sm">
                                        Log In
                                    </Link>
                                    <Link href="/signup" className="btn btn-primary text-sm">
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}
