import { Link, NavLink, useNavigate } from "react-router-dom"
import { Search, User, LogOut, ListVideo } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { useAuthStore } from "@/store/auth"
import { cn } from "@/lib/utils"

export function Navbar() {
  const { user, signOut } = useAuthStore()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { to: "/", label: "Discover" },
    { to: "/search", label: "Browse" },
    { to: "/lists", label: "My Lists" },
    { to: "/feed", label: "Feed" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[var(--color-ink-900)]/70 border-b border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-md bg-[var(--color-ember-400)] flex items-center justify-center transition-transform group-hover:rotate-12">
              <ListVideo className="w-4 h-4 text-[var(--color-ink-900)]" />
            </div>
            <span className="font-display text-xl text-[var(--color-ink-50)] tracking-tight">
              Reelist
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-1.5 text-sm rounded-md transition-colors",
                    isActive
                      ? "text-[var(--color-ink-50)] bg-[var(--color-ink-700)]/50"
                      : "text-[var(--color-ink-300)] hover:text-[var(--color-ink-50)] hover:bg-[var(--color-ink-700)]/30"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/search")}
            aria-label="Search"
          >
            <Search />
          </Button>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                onBlur={() => setTimeout(() => setMenuOpen(false), 120)}
              >
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-[var(--color-ember-400)] text-[var(--color-ink-900)]">
                    {(user.email ?? "U").slice(0, 1).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-ink-800)] shadow-2xl p-1 z-50">
                  <div className="px-3 py-2 border-b border-[var(--color-border)]">
                    <p className="text-xs text-[var(--color-ink-300)] truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("/profile")}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-ink-100)] hover:bg-[var(--color-ink-700)] rounded-md transition-colors"
                  >
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <button
                    onClick={async () => {
                      await signOut()
                      navigate("/")
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-ink-100)] hover:bg-[var(--color-ink-700)] rounded-md transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/signin")}
              >
                Sign in
              </Button>
              <Button size="sm" onClick={() => navigate("/signup")}>
                Join Reelist
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
