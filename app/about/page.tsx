import FadeIn from "@/components/FadeIn";

export default function About(){

return (
<main
className="
min-h-screen
bg-black
text-white
px-6
py-24
"
>

<div className="max-w-5xl mx-auto">

<FadeIn>

<h1 className="text-6xl font-bold">
ABOUT
</h1>


<p
className="
mt-10
text-gray-300
leading-8
max-w-2xl
"
>
Web開発とデザインを中心に、
ユーザー体験を意識した
デジタル作品を制作しています。
</p>


</FadeIn>


</div>

</main>
)

}