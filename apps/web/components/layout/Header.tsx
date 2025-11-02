"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type UserRole = "moderator" | "mualim" | "parent" | "dijete"

interface NavLink {
  id: string
  href: string
  label: string
}

interface HeaderProps {
  role: UserRole
  userName?: string
  userEmail?: string
  unreadMessagesCount?: number
  orgSlug: string
}

export function Header({ role, userName, userEmail, unreadMessagesCount = 0, orgSlug }: HeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const navigationByRole: Record<UserRole, NavLink[]> = {
    moderator: [
      { id: "moderator-dashboard", href: `/org/${orgSlug}/moderator`, label: "Dashboard" },
      { id: "moderator-razredi", href: `/org/${orgSlug}/moderator/razredi`, label: "Razredi" },
      { id: "moderator-predmeti", href: `/org/${orgSlug}/moderator/predmeti`, label: "Predmeti" },
      { id: "moderator-roditeljstvo", href: `/org/${orgSlug}/moderator/roditeljstvo`, label: "Roditeljstvo" },
    ],
    mualim: [
      { id: "mualim-dashboard", href: `/org/${orgSlug}/mualim`, label: "Dashboard" },
    ],
    parent: [
      { id: "parent-dashboard", href: `/org/${orgSlug}/roditelj`, label: "Dashboard" },
      { id: "parent-poruke", href: `/org/${orgSlug}/roditelj/poruka/nova`, label: "Poruke" },
    ],
    dijete: [
      { id: "student-dashboard", href: `/org/${orgSlug}/dijete`, label: "Dashboard" },
    ],
  }

  const navLinks = navigationByRole[role] || []

  const getRoleBasePath = () => {
    switch (role) {
      case "moderator":
        return `/org/${orgSlug}/moderator`
      case "mualim":
        return `/org/${orgSlug}/mualim`
      case "parent":
        return `/org/${orgSlug}/roditelj`
      case "dijete":
        return `/org/${orgSlug}/dijete`
      default:
        return "/"
    }
  }

  const getMessagesPath = () => {
    if (role === "mualim") return `/org/${orgSlug}/mualim/poruke`
    if (role === "parent") return `/org/${orgSlug}/roditelj/poruke`
    return "#"
  }

  const showMessagesIcon = role === "mualim" || role === "parent"

  const handleLogout = () => {
    // Obriši session cookie i localStorage
    document.cookie = "mekteb_auth_session=; path=/; max-age=0"
    if (typeof window !== "undefined") {
      localStorage.removeItem("mekteb_auth_session")
    }
    // Redirectuj na login
    router.push("/login")
  }

  const isActiveLink = (href: string) => {
    return pathname === href || pathname.startsWith(href + "/")
  }

  // Inicijali korisnika za avatar - samo nakon mount-a da izbjegnemo hydration error
  const userInitials = mounted
    ? userName
      ? userName
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)
      : userEmail?.charAt(0).toUpperCase() || "U"
    : "U" // Placeholder prije mount-a

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href={getRoleBasePath()} className="flex items-center gap-2">
            <div className="relative h-12 w-12 flex items-center justify-center">
              <Image
                src="/mekteb-logo.jpg"
                alt="Mekteb Logo"
                width={48}
                height={48}
                className="object-contain rounded-md"
                priority
              />
            </div>
            <span className="font-bold text-lg text-primary hidden sm:block">Mekteb</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActiveLink(link.href)
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center gap-4">
          {/* Messages Notification Icon */}
          {showMessagesIcon && (
            <Link href={getMessagesPath()} className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <Bell className="h-5 w-5" />
                {unreadMessagesCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                  >
                    {unreadMessagesCount > 9 ? "9+" : unreadMessagesCount}
                  </Badge>
                )}
              </Button>
            </Link>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-9 w-9 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span className="text-sm font-medium">{userInitials}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  {userName && (
                    <p className="text-sm font-medium leading-none">
                      {userName}
                    </p>
                  )}
                  {userEmail && (
                    <p className="text-xs leading-none text-muted-foreground">
                      {userEmail}
                    </p>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`${getRoleBasePath()}/profil`}>Profil</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`${getRoleBasePath()}/postavke`}>Postavke</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600 cursor-pointer"
                onClick={handleLogout}
              >
                Odjavi se
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center gap-2">
          {/* Messages Notification Icon - Mobile */}
          {showMessagesIcon && (
            <Link href={getMessagesPath()} className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="relative h-8 w-8"
              >
                <Bell className="h-4 w-4" />
                {unreadMessagesCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[10px]"
                  >
                    {unreadMessagesCount > 9 ? "9+" : unreadMessagesCount}
                  </Badge>
                )}
              </Button>
            </Link>
          )}

          {/* User Avatar for Mobile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-8 w-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span className="text-xs font-medium">{userInitials}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  {userName && (
                    <p className="text-sm font-medium leading-none">
                      {userName}
                    </p>
                  )}
                  {userEmail && (
                    <p className="text-xs leading-none text-muted-foreground">
                      {userEmail}
                    </p>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`${getRoleBasePath()}/profil`}>Profil</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`${getRoleBasePath()}/postavke`}>Postavke</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600 cursor-pointer"
                onClick={handleLogout}
              >
                Odjavi se
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Hamburger Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
                <span className="sr-only">Otvori menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Mekteb</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium transition-colors hover:text-primary px-2 py-2 rounded-md ${
                      isActiveLink(link.href)
                        ? "text-primary bg-accent"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
