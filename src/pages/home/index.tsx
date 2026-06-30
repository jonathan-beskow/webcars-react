import { Container } from "../../components/container";


export function Home() {

  const imgUrl = "https://www.ford.com.br/content/dam/Ford/website-assets/latam/br/nameplate/2025/mustang-dark-horse/overview/colorizer/cinza-torres/fbr-mustang-dark-horse-cinza-torres.jpg.dam.full.high.jpg/1755149735309.jpg";

  return (
    <Container>
      <section className="bg-white p-4 rounded-lg w-full max-w-3xl mx-auto flex justify-center items-center gap-2">
        <input placeholder="Digite o nome do carro..." className="w-full border-2 rounded-lg h-9 px-3 outline-none" />
        <button className="bg-red-500 h-9 px-8 rounded-lg text-white font-medium text-lg">Buscar</button>
      </section>

      <h1 className="font-bold text-center mt-6 text-2xl mb-4">
        Carros novos e usados em todo o Brasil!
      </h1>
      <main className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <section className="w-full bg-white rounded-lg">
          <img src={imgUrl} className="w-full rounded-lg mb-2 max-h-72 hover:scale-105 transition-all"/>
          <p className="font-bold mt-1 mb-2 px-2">Mustang Dark Horse</p>

          <div className="flex flex-col px-2">
            <span className="text-zinc-700 mb-6">Ano 2026 | 0 KM</span>
            <strong className="text-black font-medium text-xl">R$ 649.000,00</strong>
          </div>

          <div className="w-full h-px bg-slate-200 my-2">
          </div>

          <div className="px-2 pb-2">
            <span className="text-black">Brasil</span>
          </div>
        </section>
      </main>
    </Container>
  )
}
