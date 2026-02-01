'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface User {
    id: string
    name: string
    credits: number
    rating: number
}

interface Skill {
    id: number
    name: string
    teacher: string
    teacherId: string
    rating: number
    cost: number
    category: string
    description: string
}

interface Session {
    skill: Skill | null
    teacher: User | null
    learner: User
    status: 'scheduled' | 'completed'
    rating?: number
    review?: string
}

interface AppState {
    currentUser: User
    skills: Skill[]
    session: Session | null
    bookSession: (skill: Skill) => void
    completeSession: (rating: number, review: string) => void
    clearSession: () => void
    updateCredits: (amount: number) => void
}

const AppContext = createContext<AppState | undefined>(undefined)

const mockSkills: Skill[] = [
    {
        id: 1,
        name: 'React Basics',
        teacher: 'Sarah Johnson',
        teacherId: 'teacher1',
        rating: 5.0,
        cost: 10,
        category: 'Development',
        description: 'Learn React fundamentals in 2 hours'
    },
    {
        id: 2,
        name: 'UI Design Principles',
        teacher: 'Mike Chen',
        teacherId: 'teacher2',
        rating: 4.8,
        cost: 10,
        category: 'Design',
        description: 'Master UI design basics'
    },
    {
        id: 3,
        name: 'Python for Beginners',
        teacher: 'Emma Wilson',
        teacherId: 'teacher3',
        rating: 4.9,
        cost: 10,
        category: 'Development',
        description: 'Start coding with Python'
    },
    {
        id: 4,
        name: 'Digital Marketing 101',
        teacher: 'Alex Kim',
        teacherId: 'teacher4',
        rating: 4.7,
        cost: 10,
        category: 'Marketing',
        description: 'Learn marketing fundamentals'
    },
    {
        id: 5,
        name: 'Spanish Conversation',
        teacher: 'Maria Garcia',
        teacherId: 'teacher5',
        rating: 5.0,
        cost: 10,
        category: 'Languages',
        description: 'Practice conversational Spanish'
    },
    {
        id: 6,
        name: 'Photography Basics',
        teacher: 'James Brown',
        teacherId: 'teacher6',
        rating: 4.6,
        cost: 10,
        category: 'Creative',
        description: 'Master camera settings and composition'
    }
]

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState<User>({
        id: 'user1',
        name: 'You',
        credits: 10,
        rating: 4.5
    })

    const [session, setSession] = useState<Session | null>(null)

    const bookSession = (skill: Skill) => {
        const teacher: User = {
            id: skill.teacherId,
            name: skill.teacher,
            credits: 0,
            rating: skill.rating
        }

        setSession({
            skill,
            teacher,
            learner: currentUser,
            status: 'scheduled'
        })
    }

    const completeSession = (rating: number, review: string) => {
        if (!session) return

        // Transfer credits
        setCurrentUser(prev => ({
            ...prev,
            credits: prev.credits - (session.skill?.cost || 0)
        }))

        // Update session
        setSession(prev => prev ? {
            ...prev,
            status: 'completed',
            rating,
            review
        } : null)
    }

    const clearSession = () => {
        setSession(null)
    }

    const updateCredits = (amount: number) => {
        setCurrentUser(prev => ({
            ...prev,
            credits: prev.credits + amount
        }))
    }

    return (
        <AppContext.Provider
            value={{
                currentUser,
                skills: mockSkills,
                session,
                bookSession,
                completeSession,
                clearSession,
                updateCredits
            }}
        >
            {children}
        </AppContext.Provider>
    )
}

export function useApp() {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used within AppProvider')
    }
    return context
}
