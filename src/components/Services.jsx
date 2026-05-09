import { services } from "../data/homepageData"

function Services() {
  return (
    <section id="services" className="border-b border-black/10 px-5 py-14 lg:px-10 lg:py-20">
      {/* Services section */}
      <div className="mx-auto max-w-[1280px]">
        <h2 className="text-[34px] font-black uppercase tracking-[-0.03em] sm:text-[48px]">
          Our Services
        </h2>

        <a
          href="#"
          className="mt-4 inline-flex rounded-full border border-black px-5 py-2 text-[12px] font-bold uppercase tracking-[0.03em]"
        >
          View All Services
        </a>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <article key={item} className="border border-black/15 bg-white p-4">
              <div className="h-[140px] bg-[linear-gradient(125deg,#ececec,#d6d6d6)]"></div>
              <p className="mt-4 text-[24px] font-black uppercase tracking-[-0.02em]">{item}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
