import { newsPosts } from "../data/homepageData"

function News() {
  return (
    <section id="news" className="border-b border-black/10 px-5 py-14 lg:px-10 lg:py-20">
      {/* News cards */}
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-[34px] font-black uppercase tracking-[-0.03em] sm:text-[48px]">
            What's New
          </h2>
          <a
            href="#"
            className="hidden text-[13px] font-bold uppercase tracking-[0.03em] md:block"
          >
            Explore More Thoughts
          </a>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {newsPosts.map((post) => (
            <article key={post.title} className="border border-black/15 bg-white p-6">
              <h3 className="text-[22px] font-black uppercase leading-[1.05] tracking-[-0.02em]">
                {post.title}
              </h3>
              <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.03em] text-black/70">
                {post.meta}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
