'use client'

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import clsx from "clsx"
import { useState } from "react"

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Scratch", href: "/scratch" },
    { name: "Python", href: "/python" },
    { name: "Web", href: "/web" },
  ]

  return (
    <>
      <header className="flex items-center justify-between gap-3">
        <Image
          src="/code_club_logo.jpg"
          alt="Dundalk Code Club logo"
          width={40}
          height={40}
        />

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden navBtn"
        >
          ☰ Menu
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "navBtn",
                pathname === link.href && "bg-gray-300 font-bold"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </header>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="md:hidden mt-3 flex flex-col gap-2">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "navBtn w-fit",
                pathname === link.href && "bg-gray-300 font-bold"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}