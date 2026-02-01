import Link from 'next/link'
import { Skill } from '@/lib/types'
import { getInitials } from '@/lib/utils'

interface SkillCardProps {
    skill: Skill
}

export default function SkillCard({ skill }: SkillCardProps) {
    const { user } = skill

    return (
        <Link href={`/skills/${skill.id}`}>
            <div className="card-hover p-6 h-full">
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-4">
                    <span className="badge badge-primary">{skill.category}</span>
                    {skill.is_teaching && (
                        <span className="text-xs text-[var(--text-muted)] font-medium">TEACHING</span>
                    )}
                </div>

                {/* Skill Info */}
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2 line-clamp-1">
                    {skill.name}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">
                    {skill.description}
                </p>

                {/* Teacher Info */}
                {user && (
                    <div className="flex items-center space-x-3 pt-4 border-t border-[var(--border-light)]">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-muted)] flex items-center justify-center text-white font-medium text-sm">
                            {getInitials(user.full_name)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-medium text-[var(--text-primary)] text-sm truncate">
                                {user.full_name}
                            </p>
                            <div className="flex items-center space-x-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-3 h-3 ${i < 4 ? 'text-[var(--warning)]' : 'text-gray-300'}`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-xs text-[var(--text-muted)]">
                                    {user.sessions_completed || 0} sessions
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Book Button */}
                <button className="w-full mt-4 btn btn-primary text-sm">
                    Book Session
                </button>
            </div>
        </Link>
    )
}
