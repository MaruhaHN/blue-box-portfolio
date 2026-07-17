export default function KakeiboPage() {
  return (
    <main className="min-h-screen bg-black text-white py-32 px-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-6xl font-bold">
          家計簿アプリ
        </h1>

        <p className="mt-6 text-gray-400">
          毎日の収支を管理できる家計簿アプリです。
        </p>
<a
  href="https://kakeibo-app-pi-six.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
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
  Live Demo
</a>
<a
  href="https://kakeibo-app-pi-six.vercel.app/"
  target="_blank"
  rel="noopener noreferrer"
>
  GitHub
</a>
      </div>

    </main>
  );
}