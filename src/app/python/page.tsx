import Image from "next/image";
import Link from "next/link";

export default function PythonPage() {
  return (
    <>
      <section className="heroPanel p-5 md:p-6 mt-4">
        <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
          Python Projects
        </h1>
        <p className="mt-2 text-sm md:text-base text-slate-900/90">
          Explore Python programming through creative and fun projects.
        </p>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

        <article className="cardShell cardBlue p-4">
          <div className="cardImg">
            <Image
              src="/python-intro.webp"
              alt="Python Beginners"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            Python Beginners
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Learn the fundamentals of Python programming.
          </p>
          <Link className="cardCta mt-3" href="#">
            View Projects
          </Link>
        </article>

        <article className="cardShell cardBlue p-4">
          <div className="cardImg">
            <Image
              src="/more-python.webp"
              alt="Python Advanced"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            Python Advanced
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Build more complex applications and games.
          </p>
          <Link className="cardCta mt-3" href="#">
            View Projects
          </Link>
        </article>

      </section>
    </>
  );
}