import FadeIn from "@/components/FadeIn";

export default function Contact() {
  return (
    <main className="min-h-screen bg-black text-white px-5 py-32">
      <div className="max-w-5xl mx-auto text-center">

        <FadeIn>

          <h1 className="text-6xl font-bold">
            CONTACT
          </h1>

          <p className="mt-8 text-gray-400">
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

        </FadeIn>

      </div>
    </main>
  );
}