import Image from "next/image";
import Link from "next/link";

export default function WebPage() {
  return (
    <>
      <section className="heroPanel p-5 md:p-6 mt-4">
        <h1 className="text-xl md:text-2xl font-extrabold text-slate-900">
          Web Design Projects
        </h1>
        <p className="mt-2 text-sm md:text-base text-slate-900/90">
          Learn to build websites using HTML, CSS and JavaScript.
        </p>
      </section>

      <section className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

        <article className="cardShell cardGreen p-4">
          <div className="cardImg">
            <Image
              src="/web-intro.webp"
              alt="HTML Projects"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            HTML & CSS
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Build styled and structured web pages.
          </p>
          <Link className="cardCta mt-3" href="#">
            View Projects
          </Link>
        </article>

        <article className="cardShell cardGreen p-4">
          <div className="cardImg">
            <Image
              src="/more-web.webp"
              alt="JavaScript Projects"
              width={500}
              height={200}
              className="h-36 w-full object-cover"
            />
          </div>
          <h2 className="mt-3 font-extrabold text-slate-900">
            JavaScript
          </h2>
          <p className="mt-1 text-sm text-slate-900/90">
            Make interactive and dynamic web applications.
          </p>
          <Link className="cardCta mt-3" href="#">
            View Projects
          </Link>
        </article>

      </section>
    </>
  );
}