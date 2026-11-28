export default function Banner() {
  return (
    <section
      className="relative min-h-[600px] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[600px] items-center justify-center">
        <div className="px-4 text-center text-white">
          <span className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold">
            ✨ New Collection
          </span>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl md:text-6xl">
            Discover Products
            <span className="block text-orange-400">You’ll Love</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-200">
            Explore our latest collection of quality products, carefully
            selected just for you.
          </p>

          <button className="mt-8 rounded-lg bg-orange-500 px-7 py-3 font-semibold transition hover:bg-orange-600">
            Shop Now →
          </button>
        </div>
      </div>
    </section>
  );
}
