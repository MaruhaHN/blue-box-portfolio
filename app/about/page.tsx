import FadeIn from "@/components/FadeIn";

export default function About() {
  return (
    <main className="min-h-screen bg-black text-white px-5 py-32">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <h1 className="text-6xl font-bold">ABOUT</h1>

          <p className="mt-8 text-gray-300 leading-8">
            Web開発・UIデザイン・イラスト制作を中心に活動しています。
          </p>
        </FadeIn>
      </div>
    </main>
  );
}