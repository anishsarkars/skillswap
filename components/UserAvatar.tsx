import { getInitials } from '@/lib/utils'

interface UserAvatarProps {
    name: string
    avatarUrl?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    verified?: boolean
}

export default function UserAvatar({
    name,
    avatarUrl,
    size = 'md',
    verified = false
}: UserAvatarProps) {
    const sizeClasses = {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
        xl: 'w-16 h-16 text-lg'
    }

    return (
        <div className="relative inline-block">
            {avatarUrl ? (
                <img
                    src={avatarUrl}
                    alt={name}
                    className={`${sizeClasses[size]} rounded-full object-cover border-2 border-white shadow-md`}
                />
            ) : (
                <div
                    className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-muted)] flex items-center justify-center text-white font-medium shadow-md`}
                >
                    {getInitials(name)}
                </div>
            )}

            {verified && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[var(--success)] rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            )}
        </div>
    )
}
