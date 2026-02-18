import Image from "next/image";

export default function Home() {
  return (
    <main className="grid min-h-screen place-items-center bg-gray-50">
      <article className="grid grid-rows-[auto_1fr] w-[32rem] bg-white rounded-3xl shadow-2xl shadow-gray-400 border-4 border-red-400 overflow-hidden">
        <Image
          src="/fond.jpg"
          alt="Red Heaven"
          width={384}
          height={256}
          className="w-full h-64"
        />
        <section className="grid gap-6 p-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Red Heaven
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
          <footer className="flex gap-4 flex-wrap">
            <span className="bg-red-400 text-white px-6 py-3 rounded-full text-sm font-medium">
              #tailwind
            </span>
            <span className="bg-red-400 text-white px-6 py-3 rounded-full text-sm font-medium">
              #frontendeveryting
            </span>
          </footer>
        </section>
      </article>
    </main>
  );
}
