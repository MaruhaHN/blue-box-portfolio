import Link from "next/link";

const apps = [
  {
    title: "家計簿アプリ",
    href: "/apps/kakeibo",
  },
  {
    title: "TODOアプリ",
    href: "/apps/todo",
  },
];

export default function Apps() {
  return (
    <main className="min-h-screen bg-black text-white py-32 px-5">

      <h1 className="text-6xl font-bold">
        APPS
      </h1>

      <div className="grid md:grid-cols-2 gap-8 mt-16">

        {apps.map((app) => (
          <Link
            key={app.title}
            href={app.href}
            className="
            border
            border-zinc-700
            rounded-2xl
            p-8
            "
          >
            <h2 className="text-3xl font-bold">
              {app.title}
            </h2>
          </Link>
        ))}

      </div>

    </main>
  );
}