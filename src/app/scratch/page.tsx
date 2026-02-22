import Image from "next/image";
import Link from "next/link";

export default function ScratchPage() {
  return (
    <>

      <section className="heroPanel p-5 md:p-6 mt-4">
        <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
          Scratch Projects
        </h1>
        <p className="mt-2 text-sm md:text-base text-slate-900/90">
          Explore beginner to advanced Scratch coding projects.
        </p>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

        <article className="cardShell cardOrange p-4">
          <div className="cardImg">
            <Image
              src="/scratch-intro.webp"
              alt="Scratch Beginners"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            Scratch Beginners
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Start your Scratch journey with beginner projects.
          </p>
          <Link className="cardCta mt-3" href="/scratch/beginners">
            View Beginners
          </Link>
        </article>

        <article className="cardShell cardOrange p-4">
          <div className="cardImg">
            <Image
              src="/further-scratch.webp"
              alt="Scratch Intermediate"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            Scratch Intermediate
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Improve your Scratch skills with more advanced projects.
          </p>
          <Link className="cardCta mt-3" href="/scratch/intermediate">
            View Intermediate
          </Link>
        </article>

      </section>
    </>
  );
}