import { motion } from "framer-motion"
import { featuredWork } from "../data/homepageData"

function FeaturedWork() {
  return (
    <section id="work" className="border-b border-black/10 px-5 py-14 lg:px-10 lg:py-20">
      {/* Featured work cards */}
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-[34px] font-black uppercase tracking-[-0.03em] sm:text-[48px]">
            Featured Work
          </h2>
          <a
            href="#"
            className="hidden text-[13px] font-bold uppercase tracking-[0.03em] md:block"
          >
            Explore Our Work
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {featuredWork.map((work, index) => (
            <motion.article
              key={work.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex min-h-[320px] flex-col justify-between border border-black/15 bg-white p-5"
            >
              <div>
                <div className="mb-4 h-[110px] w-full bg-[linear-gradient(130deg,#dadada,#f5f5f5)]"></div>
                <p className="text-[12px] font-bold uppercase tracking-[0.03em]">
                  {work.years}
                </p>
                <h3 className="mt-3 text-[30px] font-black uppercase leading-[0.9] tracking-[-0.03em]">
                  {work.title}
                </h3>
              </div>
              <div className="mt-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.03em]">{work.client}</p>
                <p className="mt-2 text-[14px] font-medium leading-[1.4] text-black/80">
                  {work.result}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedWork
