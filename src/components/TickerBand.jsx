function TickerBand() {
  const text = "Chasing Consumers Not Algorithms"

  return (
    <section className="overflow-hidden border-y border-black/15 bg-[#111111] py-4 text-[#e7ff00]">
      {/* Repeating ticker text band */}
      <div className="animate-[ticker_18s_linear_infinite] whitespace-nowrap text-[30px] font-black uppercase leading-none tracking-[-0.03em] sm:text-[44px]">
        <span className="mx-6">{text}</span>
        <span className="mx-6">{text}</span>
        <span className="mx-6">{text}</span>
        <span className="mx-6">{text}</span>
      </div>
    </section>
  )
}

export default TickerBand
