import bannerStack from "../assets/banner-stack.png";

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Two-tone Heading, Description & CTA Buttons */}
        <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Build Your Ideal{" "}
            <span className="devstack-gradient-text block sm:inline">
              Development Stack
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Explore frontend, backend, database, and tooling options, compare
            them side by side, and put together the stack that fits your next
            project.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <a
              href="#technologies"
              className="btn devstack-gradient-bg rounded-lg border-0 px-6 text-sm font-semibold text-white shadow-sm hover:opacity-95"
            >
              Explore Technologies
            </a>
            <a
              href="#about"
              className="btn btn-outline rounded-lg border-slate-300 px-6 text-sm font-semibold text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Right: Banner Image */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <img
            src={bannerStack}
            alt="3D isometric illustration of a layered software development stack"
            className="w-full max-w-sm object-contain sm:max-w-md"
          />
        </div>
      </div>
    </section>
  );
}