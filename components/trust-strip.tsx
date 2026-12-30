import Image from 'next/image'

const supporters = [
  { name: 'Enterprise Ireland', src: '/assets/enterprise-ireland.png', width: 368, height: 152 },
]

export function TrustStrip() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="mx-auto flex w-full max-w-312 flex-col items-center gap-10 px-5 py-16 sm:px-6 md:gap-14 md:py-24"
    >
      <h2
        id="trust-heading"
        className="text-center font-heading text-3xl font-semibold leading-[1.2] text-foreground text-balance md:text-[2.75rem]"
      >
        Supported by and working with
      </h2>
      <ul className="flex w-full flex-wrap items-center justify-center gap-x-20 gap-y-8">
        {supporters.map((supporter) => (
          <li key={supporter.name}>
            <Image
              src={supporter.src}
              alt={supporter.name}
              width={supporter.width}
              height={supporter.height}
              className="h-16 w-auto rounded-md object-contain"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
