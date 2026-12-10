import { Container } from "@/components/Container";

export const metadata = {
  title: "About",
  description:
    "Who Pablo is: aerospace engineer turned Product Builder, tinkerer, and the person to bring an idea to.",
};

export default async function Page() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="lg:row-span-2">
        <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Hello there. I&apos;m Pablo Gracia Gil, and I live in sunny
            Valencia, Spain. Stay and get to know me better!
          </h1>
          <p>
            I&apos;ve always been drawn to building things. I&apos;m a creator
            at heart - the kind of person who sees a problem and can&apos;t help
            but think &quot;I could build something to fix that&quot;. In the
            past few years, and as a consequence of my professional evolution,
            I&apos;ve continued developing a strong love for building things,
            with a shift into building things{" "}
            <span className="italic"> that matter</span>.{" "}
          </p>
          <p>
            It&apos;s not just about creating something new - it&apos;s about
            solving real problems that make a positive difference in
            people&apos;s lives. I started out as an aerospace engineer,
            simulating turboprop engines at GE Aviation and running CFD
            simulations for clients at Ricardo. Somewhere along the way I
            realised I enjoyed building the tools more than running the
            simulations, so I moved into software, and later into Product
            Management at Microsoft. That&apos;s what really opened my eyes to
            the bigger picture: great products aren&apos;t just about clean
            code or fancy features, they are about understanding what people
            truly need and finding elegant ways to deliver it. Today I work as
            a Builder, which means owning the problem and shipping the
            solution myself.
          </p>
          <p>
            Speaking of personal projects - a while ago I found myself frustrated
            with how complicated it was to manage shared finances with my wife.
            I shopped around for solutions and found that none of them truly
            fitted my needs. So, I decided to build one for us: Pynqle, which is on hold for now while I work on Mis Cestas. And I&apos;ll
            admit it: perhaps the excitement about building my own app made me
            overlook some existing solutions that could have worked. Alas, this
            is a decision I don&apos;t regret. I have had tremendous fun
            building this project from scratch.
          </p>
          <p>
            On another note on personal projects (aka,{" "}
            <span className="italic">hobbies</span>), I have always had a strong
            interest in 3D Design (CAD). At some point I decided to check a
            long-lasting item in my wishlist, and treated myself to a 3D
            printer. Oh boy, has it been fun. There&apos;s something incredibly
            satisfying about starting with an idea on a screen and ending with a
            functional piece that you can hold with your hands. I wanted to put
            my newly acquired skills and capabilities to practice, so I
            created prototypes and pieces that my wife&apos;s business (
            <a href="https://plantylight.com/">plantylight</a>) turned into
            home decor items.
          </p>
          <p>
            If there is one thing to take from this, it&apos;s that I love
            creating things of value. As I mentioned before,{" "}
            <span className="italic">I&apos;m a creator at heart.</span> If you
            have an idea you want an honest opinion on, or want to build
            something together, you can find me at{" "}
            <a
              href="mailto:talk@with-pablo.com"
              className="text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
            >
              talk@with-pablo.com
            </a>
            . Thank you for coming to my TED Talk.
          </p>
        </div>
      </div>
    </Container>
  );
}
