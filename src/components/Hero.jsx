import { motion } from "framer-motion"
import { heroStats } from "../data/homepageData"

const heroImage =
  "https://rise-atseven.transforms.svdcdn.com/production/images/RedBull-Instagram-Post-45.png?w=1890&h=2363&q=100&auto=format&fit=crop&dm=1753775231&s=60dc0e3c84825da30f8d809caf5fabe1"

const awardLogos = [
  {
    src: "https://rise-atseven.transforms.svdcdn.com/production/images/Placeholder-logos/Mask-group.png?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750847620&s=e302afbd58f1be1cd9a3b75a2d8969fe",
    alt: "Global Search Awards",
    className: "h-4 w-auto sm:h-5",
  },
  {
    src: "https://rise-atseven.transforms.svdcdn.com/production/images/Placeholder-logos/Mask-group.png?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750847620&s=e302afbd58f1be1cd9a3b75a2d8969fe",
    alt: "The Drum",
    className: "h-4 w-auto sm:h-5",
  },
  {
    src: "https://rise-atseven.transforms.svdcdn.com/production/images/Logos/Awards/White/UKSocial-Media-Awards-White.png?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750847605&s=8ab3593005a19fec2b91467ddd4869ea",
    alt: "UK Social Media Awards",
    className: "h-8 w-auto sm:h-10",
  },
  {
    src: "https://rise-atseven.transforms.svdcdn.com/production/images/Logos/Awards/White/UK-Content-Awards-White.png?w=2000&q=80&fm=webp&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.5&dm=1750847605&s=1eb3d80746ace5c014434b6f0284de6f",
    alt: "UK Content Awards",
    className: "h-6 w-auto sm:h-8",
  },
]

function Hero() {
  return (
    <section className="px-4 pb-6 pt-3 lg:px-5">
      {/* Hero heading block */}
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[16px] border border-white/20 bg-[#7b8ea5] px-6 pb-7 pt-28 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] sm:px-8 lg:min-h-[760px] lg:px-14 lg:pt-36">
        <img
          src={heroImage}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(4,20,71,0.6)_8%,rgba(11,39,117,0.45)_35%,rgba(90,124,159,0.72)_76%,rgba(132,156,180,0.8)_100%)]"></div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(15,39,140,0.54),transparent_45%)]"></div>
        <div className="pointer-events-none absolute inset-0 backdrop-blur-[1.8px]"></div>

        <div className="relative z-10">
          <p className="mx-auto max-w-[330px] text-center text-[10px] font-bold uppercase leading-[1.2] tracking-[0.02em] text-white/95 sm:max-w-[420px] sm:text-[12px]">
            #1 MOST RECOMMENDED CONTENT MARKETING AGENCY
          </p>
          <div className="mx-auto mt-3 flex w-fit items-center gap-3 rounded-full border border-white/20 bg-white/8 px-3 py-2 backdrop-blur-sm sm:gap-4">
            {awardLogos.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className={`${logo.className} object-contain`}
                loading="lazy"
              />
            ))}
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 mt-10 text-center text-[60px] font-semibold leading-[0.92] tracking-[-0.045em] text-white sm:text-[96px] lg:text-[138px]"
        >
          We Create
          <br />
          Category{" "}
          <span
            className="inline-flex h-[70px] w-[64px] translate-y-1 items-end justify-center overflow-hidden rounded-[14px] border border-white/40 bg-center bg-cover text-[17px] font-bold text-transparent sm:h-[96px] sm:w-[86px] sm:text-[20px] lg:h-[122px] lg:w-[110px] lg:text-[23px]"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            .
          </span>
          {" "}
          Leaders
        </motion.h1>

        <p className="relative z-10 mt-4 text-center text-[44px] font-medium tracking-[-0.02em] text-white sm:text-[50px] lg:text-[58px]">
          on every searchable platform
        </p>

        <p className="absolute bottom-4 left-6 z-10 max-w-[620px] text-[14px] font-medium leading-[1.35] tracking-[-0.01em] text-white/95 sm:text-[17px] lg:left-8 lg:text-[33px]">
          Organic media planners creating, distributing and optimising search-first
          content for SEO, Social, PR, AI and LLM search
        </p>

        {/* Hero stats row */}
        <div className="absolute bottom-4 right-6 z-10 text-right lg:right-8">
          {heroStats.map((item) => (
            <p key={item} className="text-[13px] font-semibold leading-[1.3] text-white/95 sm:text-[16px] lg:text-[30px]">
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
