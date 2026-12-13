import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-8 text-center text-white">
      <h1 className="mb-4 text-4xl font-bold">
        Meu Primeiro App na Vercel
      </h1>
      <p className="mb-8 max-w-md text-lg text-slate-300">
        Esta página foi criada com Next.js e está rodando no meu computador.
      </p>

      <Link 
        href="/sobre" 
        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
      >
        Saiba Mais
      </Link>
    </main>
  );
}
