function Footer() {
  return (
    <footer id="contact" className="px-5 py-14 lg:px-10 lg:py-20">
      {/* Footer and contact CTA */}
      <div className="mx-auto max-w-[1280px] border border-black bg-black px-6 py-10 text-center text-white sm:px-10">
        <p className="text-[13px] font-bold uppercase tracking-[0.03em] text-[#e7ff00]">
          Ready to Rise at Seven?
        </p>
        <h2 className="mt-3 text-[34px] font-black uppercase tracking-[-0.03em] sm:text-[52px]">
          Stay updated with Rise news
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#"
            className="rounded-full border border-white px-6 py-3 text-[13px] font-bold uppercase tracking-[0.03em] transition-colors hover:bg-white hover:text-black"
          >
            Meet The Risers
          </a>
          <a
            href="#"
            className="rounded-full border border-[#e7ff00] bg-[#e7ff00] px-6 py-3 text-[13px] font-bold uppercase tracking-[0.03em] text-black"
          >
            Blog & Resources
          </a>
        </div>

        <div className="mt-10 grid gap-6 border-t border-white/20 pt-6 text-left md:grid-cols-2">
          <div className="grid grid-cols-2 gap-2 text-[11px] font-bold uppercase tracking-[0.03em] text-white/85">
            <p>Services</p>
            <p>Work</p>
            <p>About</p>
            <p>Culture</p>
            <p>Meet The Risers</p>
            <p>Careers</p>
            <p>Blog & Resources</p>
            <p>Webinars</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-bold uppercase tracking-[0.03em] text-white/85">
            <p>Sheffield</p>
            <p>Manchester</p>
            <p>London</p>
            <p>New York</p>
            <p>Contact</p>
          </div>
        </div>

        <div className="mt-6 border-t border-white/20 pt-6 text-[11px] font-medium uppercase tracking-[0.03em] text-white/70">
          <p>© 2025 Rise at Seven Ltd. All rights reserved</p>
          <p className="mt-1">Company Number 11955187</p>
          <p className="mt-1">VAT Registered GB 322402945</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
