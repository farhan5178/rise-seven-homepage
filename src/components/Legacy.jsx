import { legacyCards } from "../data/homepageData"

function Legacy() {
  return (
    <section id="legacy" className="border-b border-black/10 px-5 py-14 lg:px-10 lg:py-20">
      {/* Legacy section */}
      <div className="mx-auto max-w-[1280px]">
        <h2 className="text-[34px] font-black uppercase tracking-[-0.03em] sm:text-[48px]">
          Legacy In The Making
        </h2>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {legacyCards.map((card) => (
            <article key={card.title} className="border border-black/15 bg-white p-6">
              <h3 className="text-[30px] font-black uppercase leading-[0.95] tracking-[-0.03em]">
                {card.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.5] text-black/80">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Legacy
