import Image from "next/image";

export default function ComingSoonBanner() {
  return (
    <section
      aria-labelledby="custom-studio-title"
      className="relative mx-auto grid min-h-[min(760px,calc(100svh-76px))] max-w-[1680px] items-center gap-8 overflow-hidden px-[7%] py-12 md:grid-cols-[0.9fr_1.1fr] md:gap-10 md:py-16 lg:gap-16"
    >
      <div className="relative z-10 py-4">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-white/55 px-4 py-2 text-[9px] font-bold tracking-[2px] text-accent-dark shadow-sm backdrop-blur-sm">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-35" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          CUSTOM STUDIO · COMING SOON
        </p>

        <p className="text-[10px] font-bold tracking-[3px] text-muted">MADE PERSONAL, MADE YOURS</p>
        <h1
          id="custom-studio-title"
          className="mt-4 max-w-[650px] font-serif text-[clamp(58px,8vw,108px)] leading-[0.92] tracking-[-0.055em]"
        >
          Coming
          <br />
          <span className="italic text-accent">soon.</span>
        </h1>
        <p className="mt-7 max-w-[430px] text-sm leading-7 text-muted md:text-base md:leading-8">
          Your hoodie. Your artwork. Your story. We&apos;re putting the finishing touches on a new way to
          make your next favourite piece unmistakably yours.
        </p>
        <div className="mt-9 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-accent/60" />
          <span className="text-[9px] font-semibold tracking-[2px] text-muted">THE HERITAGE CUSTOM STUDIO</span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[580px]">
        <div
          className="absolute inset-[8%] rounded-full bg-[#a9977d]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="relative aspect-[0.9/1] overflow-hidden rounded-[30px] border border-white/75 shadow-[0_32px_90px_rgba(65,53,39,0.2)] md:rounded-[38px]"
          style={{
            background:
              "radial-gradient(ellipse at 52% 40%, #f5f0e8 0%, #e6ddd0 58%, #d2c5b3 100%)",
          }}
        >
          <div className="absolute inset-3 rounded-[22px] border border-white/45 md:inset-4 md:rounded-[28px]" aria-hidden="true" />
          <Image
            src="/images/products/printed-black-hoodie.png"
            alt="Black hoodie with a sample custom chest print shown in a design preview"
            fill
            sizes="(max-width: 768px) 90vw, 48vw"
            fetchPriority="high"
            className="object-contain p-[5%] drop-shadow-[0_18px_22px_rgba(24,22,19,0.2)]"
          />

          <div
            className="pointer-events-none absolute left-[37%] top-[35%] h-[15%] w-[26%] rounded-md border border-dashed border-accent/90"
            aria-hidden="true"
          >
            <span className="absolute -left-1 -top-1 size-2 rounded-[2px] bg-background shadow-sm" />
            <span className="absolute -right-1 -top-1 size-2 rounded-[2px] bg-background shadow-sm" />
            <span className="absolute -bottom-1 -left-1 size-2 rounded-[2px] bg-background shadow-sm" />
            <span className="absolute -bottom-1 -right-1 size-2 rounded-[2px] bg-background shadow-sm" />
          </div>

          <div
            className="absolute left-5 top-5 flex items-center gap-3 rounded-xl border border-white/75 bg-background/85 px-3.5 py-3 shadow-[0_10px_30px_rgba(41,39,33,0.12)] backdrop-blur-md md:left-7 md:top-7"
            aria-hidden="true"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-accent/10 text-accent">
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                <path d="M12 2.8 14.3 9.7 21.2 12l-6.9 2.3L12 21.2l-2.3-6.9L2.8 12l6.9-2.3L12 2.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                <path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z" fill="currentColor" />
              </svg>
            </span>
            <span>
              <span className="block text-[8px] font-bold tracking-[1.4px] text-muted">DESIGN PREVIEW</span>
              <span className="mt-0.5 block font-serif text-sm">Artwork in progress</span>
            </span>
          </div>

          <div
            className="absolute bottom-5 right-5 rounded-xl border border-white/75 bg-background/85 px-4 py-3 shadow-[0_10px_30px_rgba(41,39,33,0.12)] backdrop-blur-md md:bottom-7 md:right-7"
            aria-hidden="true"
          >
            <span className="block text-[8px] font-bold tracking-[1.4px] text-muted">PLACEMENT</span>
            <span className="mt-1 flex items-center gap-2 text-[11px] font-semibold">
              <span className="size-1.5 rounded-full bg-accent" />
              FRONT CHEST
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
