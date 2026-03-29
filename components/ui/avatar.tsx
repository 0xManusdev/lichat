import * as React from "react"

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback?: string;
  isOnline?: boolean;
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, fallback, isOnline, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-black/5 bg-zinc-100 ${className || ''}`}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={fallback || "Avatar"}
            className="aspect-square h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-[10px] font-medium text-zinc-500">
            {fallback || "AI"}
          </div>
        )}
        
        {isOnline && (
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500" />
        )}
      </div>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
