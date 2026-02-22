'use client'

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Hero */}
          <section className="heroPanel p-5 md:p-6">
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
              Learn to code with Code Club
            </h1>
            <p className="mt-2 text-slate-900/90 text-sm md:text-base">
              Our projects help you develop skills to learn how to create games, animations,
              and much more. Choose from hundreds of projects. Ages 9 to 13.
            </p>
          </section>

          {/* Cards */}
          <section className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {/* Scratch */}
            <article className="cardShell cardOrange p-4">
              <div className="cardImg">
                <Image
                  src="/scratch.png"
                  alt="Scratch"
                  width={500}
                  height={200}
                  className="h-36 w-full object-cover"
                />
              </div>
              <h2 className="mt-3 font-extrabold text-slate-900">Scratch</h2>
              <p className="mt-1 text-sm text-slate-900/90">
                Create animations, apps, and games with blocks, code concepts, and sounds.
              </p>
              <Link className="cardCta mt-3" href="/scratch">
                Explore Scratch Projects
              </Link>
            </article>

            {/* Python */}
            <article className="cardShell cardBlue p-4">
              <div className="cardImg">
                <Image
                  src="/python.png"
                  alt="Python"
                  width={500}
                  height={200}
                  className="h-36 w-full object-cover"
                />
              </div>
              <h2 className="mt-3 font-extrabold text-slate-900">Python</h2>
              <p className="mt-1 text-sm text-slate-900/90">
                Make digital art, games, and more while exploring one of the most popular languages.
              </p>
              <Link className="cardCta mt-3" href="/python">
                Explore Python Projects
              </Link>
            </article>

            {/* Web */}
            <article className="cardShell cardGreen p-4">
              <div className="cardImg">
                <Image
                  src="/web.png"
                  alt="Web design"
                  width={500}
                  height={200}
                  className="h-36 w-full object-cover"
                />
              </div>
              <h2 className="mt-3 font-extrabold text-slate-900">Web design</h2>
              <p className="mt-1 text-sm text-slate-900/90">
                Build websites and learn HTML, CSS, and JavaScript.
              </p>
              <Link className="cardCta mt-3" href="/web">
                Explore Web Projects
              </Link>
            </article>
          </section>
    </>  
  )
}