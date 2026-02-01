import { Session } from '@/lib/types'
import { formatDateTime, getInitials } from '@/lib/utils'

interface SessionCardProps {
    session: Session
    currentUserId?: string
}

export default function SessionCard({ session, currentUserId }: SessionCardProps) {
    const isTeacher = session.teacher_id === currentUserId
    const otherUser = isTeacher ? session.learner : session.teacher

    const getStatusBadge = () => {
        switch (session.status) {
            case 'completed':
                return <span className="badge badge-success">Completed</span>
            case 'pending':
                return <span className="badge badge-warning">Pending</span>
            case 'cancelled':
                return <span className="badge badge-error">Cancelled</span>
            default:
                return null
        }
    }

    return (
        <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                        {session.skill?.name || 'Session'}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">
                        {session.scheduled_at ? formatDateTime(session.scheduled_at) : 'Not scheduled'}
                    </p>
                </div>
                {getStatusBadge()}
            </div>

            {/* Role and User Info */}
            <div className="flex items-center space-x-3 mb-4 p-3 bg-[var(--bg-tertiary)] rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-muted)] flex items-center justify-center text-white font-medium">
                    {otherUser ? getInitials(otherUser.full_name) : '?'}
                </div>
                <div>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide">
                        {isTeacher ? 'Learning from' : 'Teaching'}
                    </p>
                    <p className="font-medium text-[var(--text-primary)]">
                        {otherUser?.full_name || 'Unknown User'}
                    </p>
                </div>
            </div>

            {/* Skill description */}
            {session.skill?.description && (
                <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">
                    {session.skill.description}
                </p>
            )}

            {/* Actions */}
            <div className="flex gap-2 mt-4">
                {session.status === 'pending' && (
                    <>
                        <button className="flex-1 btn btn-primary text-sm">
                            Mark Complete
                        </button>
                        <button className="btn btn-ghost text-sm">
                            Cancel
                        </button>
                    </>
                )}
                {session.status === 'completed' && !session.completed_at && (
                    <button className="flex-1 btn btn-secondary text-sm">
                        Leave Review
                    </button>
                )}
                {session.status === 'completed' && session.completed_at && (
                    <button className="flex-1 btn btn-ghost text-sm">
                        View Details
                    </button>
                )}
            </div>
        </div>
    )
}
