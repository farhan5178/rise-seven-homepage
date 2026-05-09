import { searchablePlatforms } from "../data/homepageData"

function PlatformsRow() {
  return (
    <section className="border-b border-black/10 px-4 py-6 lg:px-10">
      {/* Searchable platforms chips */}
      <div className="mx-auto flex max-w-[1380px] flex-wrap gap-2">
        {searchablePlatforms.map((platform) => (
          <span
            key={platform}
            className="rounded-full border border-black/20 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.04em]"
          >
            {platform}
          </span>
        ))}
      </div>
    </section>
  )
}

export default PlatformsRow
