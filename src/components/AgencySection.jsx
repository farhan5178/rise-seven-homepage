function AgencySection() {
  return (
    <section className="border-b border-black/10 px-4 py-12 lg:px-10 lg:py-16">
      {/* Agency behind and demand/discovery block */}
      <div className="mx-auto max-w-[1380px]">
        <h2 className="text-[40px] font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-[64px]">
          The agency behind ...
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {["SN", "Red Bull", "Dojo", "JD Sports", "Pooky", "Parkdean"].map((logo) => (
            <span
              key={logo}
              className="rounded-full border border-black/20 bg-white px-4 py-2 text-[12px] font-bold uppercase tracking-[0.03em]"
            >
              {logo}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#"
            className="rounded-full border border-black bg-black px-5 py-2 text-[12px] font-bold uppercase tracking-[0.03em] text-white"
          >
            Our Story
          </a>
          <a
            href="#"
            className="rounded-full border border-black px-5 py-2 text-[12px] font-bold uppercase tracking-[0.03em]"
          >
            Our Services
          </a>
        </div>

        <p className="mt-8 max-w-[1000px] text-[20px] font-bold uppercase leading-[1.2] tracking-[-0.02em] sm:text-[30px]">
          A global team of search-first content marketers engineering semantic
          relevancy and category signals for both the internet and people.
        </p>

        <article className="mt-10 border border-black/15 bg-[linear-gradient(145deg,#121212,#353535)] p-6 text-white sm:p-10">
          <h3 className="text-[48px] font-black uppercase leading-[0.86] tracking-[-0.04em] sm:text-[84px]">
            Driving <br />
            Demand <br />& Discovery
          </h3>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#"
              className="rounded-full border border-white bg-white px-5 py-2 text-[12px] font-bold uppercase tracking-[0.03em] text-black"
            >
              Our Story
            </a>
            <a
              href="#"
              className="rounded-full border border-white px-5 py-2 text-[12px] font-bold uppercase tracking-[0.03em]"
            >
              Our Services
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

export default AgencySection
