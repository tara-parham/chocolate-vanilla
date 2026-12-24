export default function HeroSection() {
  return (
    <section className="bg-cream mt-5">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:px-6 md:grid-cols-2 lg:py-0 xl:px-8">
        <div>
          <h1 className="font-brand text-3xl font-bold text-chocolate sm:text-4xl lg:text-5xl">
            Every Bake Starts Here
          </h1>
          <p className="mt-3 max-w-lg text-base sm:text-lg">
            Buy and sell new and used baking equipment for your home kitchen.
          </p>
        </div>
        <img
          src="/Images/HeroPhoto.png"
          alt="Stand mixer, rolling pin, whisk, and baking pan"
          width="1024"
          height="1024"
          className="max-w-full justify-self-center rounded-lg object-cover"
        />
      </div>
    </section>
  )
}
