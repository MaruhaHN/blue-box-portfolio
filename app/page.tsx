
import FadeIn from "@/components/FadeIn";

const works = [
  {
    number:"01",
    title:"Portfolio Website",
    category:"Web Development",
    tech:"Next.js / TypeScript",
  },
  {
    number:"02",
    title:"Dashboard App",
    category:"Application",
    tech:"React / UI Design",
  },
  {
    number:"03",
    title:"Design System",
    category:"UI Design",
    tech:"Figma",
  },
];

 

export default function Home() {
  return (
    <main
className="
min-h-screen
bg-black
text-white
relative
overflow-hidden
"
>
  <div
className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[700px]
h-[700px]
bg-blue-500/20
blur-[160px]
rounded-full
"
/>
      {/* Hero */}
     <section
  id="home"
  className="
  min-h-screen
  flex
  items-center
  justify-center
  px-5
  sm:px-8
  lg:px-16
  "
>

        <div className="w-full max-w-6xl">
  <FadeIn>

    <div className="max-w-4xl">

      <p className="text-gray-400 tracking-widest mb-6">
        WEB DEVELOPER / DESIGNER
      </p>

      <h1
        className="
text-[clamp(4rem,12vw,10rem)]
font-bold
leading-none
tracking-tight
"
      >
      
BLUE 
<br />
BOX

      </h1>

      <p
        className="
        mt-8
        text-base
        sm:text-lg
        md:text-xl
        text-gray-300
        leading-8
        "
      >
        Creating digital experiences
      </p>

      <div className="mt-10">
        <a
          href="#works"
          className="
          inline-flex
          items-center
          justify-center
          border
          border-white
          px-8
          py-4
          rounded-full
          text-base
          md:text-lg
          hover:bg-white
          hover:text-black
          transition
          "
        >
          View Works
        </a>
      </div>

    </div>

  </FadeIn>
</div>


      </section>


      {/* About preview */}
     <section
id="about"
className="
min-h-screen
flex
items-center
justify-center
bg-zinc-900
px-5
sm:px-8
lg:px-16
"
>

<FadeIn>
        <div className="max-w-3xl text-center">

          <h2 className="text-5xl font-bold mb-6">
            ABOUT
          </h2>


          <p
className="
mx-auto
max-w-2xl
text-base
md:text-lg
leading-8
text-gray-300
"
>
            Web development and design.
            <br />
            Creating useful and beautiful experiences.
          </p>

        </div>

      </FadeIn>
      </section>


      {/* Works preview */}
      <section
  id="works"
  className="
  min-h-screen
  px-5
  sm:px-8
  lg:px-16
  flex
  flex-col
  justify-center
  "
>

<div className="w-full max-w-6xl mx-auto">


<FadeIn>

<div className="text-center">

<h2
className="
text-5xl
font-bold
"
>
WORKS
</h2>

<p
className="
mt-4
text-gray-400
"
>
Recent Projects
</p>

</div>

</FadeIn>


<div
className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-8
mt-16
"
>

{works.map((work)=>(

<FadeIn key={work.title}>

<div
className="
group
border
border-blue-500/20
rounded-2xl
p-8
bg-black
hover:border-blue-400
hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]
transition
duration-500
hover:-translate-y-2
"
>


<p
className="
text-sm
text-gray-500
mb-10
"
>
{work.number}
</p>


<h3
className="
text-3xl
font-bold
mb-4
"
>
{work.title}
</h3>


<p
className="
text-gray-400
mb-3
"
>
{work.category}
</p>


<p
className="
text-sm
text-gray-600
"
>
{work.tech}
</p>


</div>

</FadeIn>

))}

</div>


</div>

</section>
{/* Contact */}

<section
id="contact"
className="
min-h-screen
flex
items-center
justify-center
px-5
"
>

<FadeIn>

<div className="text-center">

<h2
className="
text-5xl
sm:text-6xl
font-bold
"
>
CONTACT
</h2>

<p
className="
mt-8
text-gray-400
"
>
Let's create something amazing.
</p>


<a
href="mailto:your@email.com"
className="
inline-block
mt-10
border
border-white
px-8
py-4
rounded-full
hover:bg-white
hover:text-black
transition
"
>
Get In Touch
</a>


</div>

</FadeIn>

</section>

<footer
className="
border-t
border-zinc-800
py-8
text-center
text-sm
text-gray-500
"
>

© 2026 BLUE BOX. All rights reserved.

</footer>
    </main>
  );
}
