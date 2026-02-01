'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface User {
    id: string
    name: string
    rating: number
}

interface Skill {
    id: number
    name: string
    teacher: string
    teacherId: string
    rating: number
    category: string
    description: string
    isTeaching: boolean
}

interface Session {
    id: string
    skill: Skill | null
    teacher: User | null
    learner: User
    status: 'pending' | 'scheduled' | 'in-progress' | 'completed' | 'rejected'
    meetLink?: string
    notes?: string
    timeSlot?: string
    rating?: number
    review?: string
}

interface AppState {
    currentUser: User
    skills: Skill[]
    session: Session | null
    bookSession: (skill: Skill, notes?: string, timeSlot?: string) => void
    completeSession: (rating: number, review: string) => void
    clearSession: () => void
}

const AppContext = createContext<AppState | undefined>(undefined)

const mockSkills: Skill[] = [
    {
        id: 1,
        name: 'React Basics',
        teacher: 'Sarah Johnson',
        teacherId: 'teacher1',
        rating: 5.0,
        category: 'Development',
        description: 'Learn React fundamentals in 2 hours',
        isTeaching: true
    },
    {
        id: 2,
        name: 'UI Design Principles',
        teacher: 'Mike Chen',
        teacherId: 'teacher2',
        rating: 4.8,
        category: 'Design',
        description: 'Master UI design basics',
        isTeaching: true
    },
    {
        id: 3,
        name: 'Python for Beginners',
        teacher: 'Emma Wilson',
        teacherId: 'teacher3',
        rating: 4.9,
        category: 'Development',
        description: 'Start coding with Python',
        isTeaching: true
    },
    {
        id: 4,
        name: 'Need help with Calculus',
        teacher: 'Alex Kim',
        teacherId: 'teacher4',
        rating: 4.7,
        category: 'Math',
        description: 'Struggling with integrals and derivatives',
        isTeaching: false
    },
    {
        id: 5,
        name: 'Want to learn Piano',
        teacher: 'Maria Garcia',
        teacherId: 'teacher5',
        rating: 5.0,
        category: 'Music',
        description: 'Looking for someone to teach me basic piano',
        isTeaching: false
    },
    {
        id: 6,
        name: 'History Tutor Needed',
        teacher: 'James Brown',
        teacherId: 'teacher6',
        rating: 4.6,
        category: 'History',
        description: 'Need help preparing for midterms',
        isTeaching: false
    }
]

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState<User>({
        id: 'user1',
        name: 'You',
        rating: 4.5
    })

    const [session, setSession] = useState<Session | null>(null)

    const bookSession = (skill: Skill, notes: string = '', timeSlot: string = 'Today, 2:00 PM') => {
        const teacher: User = {
            id: skill.teacherId,
            name: skill.teacher,
            rating: skill.rating
        }

        const meetId = Math.random().toString(36).substring(7)

        setSession({
            id: Math.random().toString(36).substring(7),
            skill,
            teacher,
            learner: currentUser,
            status: 'scheduled',
            meetLink: `https://meet.google.com/${meetId}`,
            notes,
            timeSlot
        })
    }

    const completeSession = (rating: number, review: string) => {
        if (!session) return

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

    return (
        <AppContext.Provider
            value={{
                currentUser,
                skills: mockSkills,
                session,
                bookSession,
                completeSession,
                clearSession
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
