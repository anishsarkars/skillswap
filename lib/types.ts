// Database Types
export interface User {
    id: string;
    email: string;
    full_name: string;
    college: string;
    bio?: string;
    avatar_url?: string;
    credits: number;
    verified: boolean;
    sessions_completed: number;
    created_at: string;
}

export interface Skill {
    id: string;
    user_id: string;
    name: string;
    description: string;
    category: string;
    is_teaching: boolean;
    created_at: string;
    user?: User;
}

export interface Session {
    id: string;
    skill_id: string;
    teacher_id: string;
    learner_id: string;
    status: 'pending' | 'completed' | 'cancelled';
    scheduled_at?: string;
    completed_at?: string;
    created_at: string;
    skill?: Skill;
    teacher?: User;
    learner?: User;
}

export interface Review {
    id: string;
    session_id: string;
    reviewer_id: string;
    reviewee_id: string;
    rating: number;
    comment?: string;
    created_at: string;
    reviewer?: User;
    session?: Session;
}

export interface SessionMessage {
    id: string;
    session_id: string;
    user_id: string;
    message: string;
    created_at: string;
    user?: User;
}

export interface CreditTransaction {
    id: string;
    user_id: string;
    amount: number;
    type: 'earned' | 'spent';
    session_id: string;
    created_at: string;
}
