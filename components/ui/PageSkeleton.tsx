import Block from "@/components/ui/SkeletonBlock";

type PageSkeletonVariant =
  | "generic"
  | "grid"
  | "product"
  | "editor"
  | "cart"
  | "form"
  | "orders"
  | "account"
  | "dashboard"
  | "article";

function HeaderSkeleton() {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-line/80 px-[7%] md:h-[78px]">
      <Block className="h-7 w-32 md:w-40" />
      <div className="flex items-center gap-3">
        <Block className="size-10 rounded-full" />
        <Block className="h-10 w-16 rounded-full" />
        <Block className="size-10 rounded-full md:hidden" />
      </div>
    </header>
  );
}

function PageHeading() {
  return (
    <div className="mb-8">
      <Block className="mb-4 h-3 w-28" />
      <Block className="h-11 w-64 max-w-full" />
    </div>
  );
}

export function HomeCatalogSkeleton() {
  return (
    <div className="home-catalog-skeleton" aria-busy="true" aria-label="Loading collection">
      <div className="mx-auto w-[min(88vw,1640px)]">
        <Block dark className="mb-5 h-3 w-36" />
        <Block dark className="mb-3 h-12 w-72 max-w-full" />
        <Block dark className="mb-9 h-4 w-80 max-w-full" />
        <div className="flex gap-7 overflow-hidden pb-8">
          {[0, 1, 2, 3].map((item) => (
            <div className="w-[min(24vw,320px)] min-w-[210px] shrink-0" key={item}>
              <Block dark className="mb-4 h-[330px] w-full" />
              <Block dark className="mb-2 h-4 w-3/4" />
              <Block dark className="h-3 w-1/2" />
            </div>
          ))}
        </div>
        <div className="home-catalog-skeleton__creations">
          <Block className="mb-4 h-3 w-36" />
          <Block className="mb-4 h-10 w-64 max-w-full" />
          <Block className="mb-9 h-4 w-72 max-w-full" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 min-[760px]:grid-cols-3 min-[1100px]:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item}>
                <Block className="mb-4 aspect-[4/5] w-full" />
                <Block className="mb-2 h-3 w-2/3" />
                <Block className="h-4 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
        <div className="overflow-hidden rounded-lg" key={item}>
          <Block className="aspect-[5/6] w-full" />
          <div className="space-y-3 p-4">
            <Block className="h-3 w-20" />
            <Block className="h-5 w-4/5" />
            <Block className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EditorContentSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)]" aria-hidden="true">
      <Block className="min-h-[520px] w-full rounded-2xl" />
      <div className="space-y-5 rounded-2xl border border-line bg-card p-6">
        {[0, 1, 2, 3, 4].map((item) => <Block key={item} className="h-12 w-full rounded-md" />)}
      </div>
    </div>
  );
}

export function CartContentSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]" aria-hidden="true">
      <div className="divide-y divide-line border-y border-line">
        {[0, 1].map((item) => (
          <div className="flex gap-5 py-5" key={item}>
            <Block className="h-36 w-32 shrink-0 rounded-lg" />
            <div className="flex flex-1 flex-col justify-between py-2">
              <Block className="h-5 w-48 max-w-full" />
              <Block className="h-9 w-36" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-52 rounded-xl bg-card p-6">
        <Block className="mb-8 h-6 w-40" />
        <Block className="mb-4 h-4 w-full" />
        <Block className="h-12 w-full" />
      </div>
    </div>
  );
}

export function CheckoutContentSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]" aria-hidden="true">
      <div className="grid gap-5 rounded-xl border border-line p-6 md:grid-cols-2">
        {[0, 1, 2, 3, 4].map((item) => <Block key={item} className="h-12 w-full rounded-md" />)}
      </div>
      <div className="space-y-5 rounded-xl bg-card p-6">
        {[0, 1, 2, 3].map((item) => <Block key={item} className="h-8 w-full" />)}
      </div>
    </div>
  );
}

export function OrdersContentSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      {[0, 1].map((item) => (
        <div className="space-y-5 rounded-xl border border-line p-6" key={item}>
          <Block className="h-10 w-full" />
          <Block className="h-20 w-full" />
          <Block className="h-8 w-40" />
        </div>
      ))}
    </div>
  );
}

export function AdminContentSkeleton() {
  return (
    <>
      <Block className="mb-6 h-24 w-full rounded-xl" />
      <div className="grid gap-5 md:grid-cols-2" aria-hidden="true">
        <Block className="h-72 rounded-xl" />
        <Block className="h-72 rounded-xl" />
      </div>
    </>
  );
}

export default function PageSkeleton({ variant = "generic" }: { variant?: PageSkeletonVariant }) {
  return (
    <main aria-busy="true" aria-label="Loading page">
      <HeaderSkeleton />
      {variant === "product" ? (
        <section className="mx-auto grid max-w-7xl gap-8 px-[7%] py-10 lg:grid-cols-2 lg:gap-12 lg:py-[60px]">
          <div>
            <Block className="aspect-[4/5] w-full rounded-xl" />
            <div className="mt-4 flex gap-3">
              <Block className="h-20 w-20 rounded-lg" />
              <Block className="h-20 w-20 rounded-lg" />
            </div>
          </div>
          <div className="pt-3">
            <Block className="mb-4 h-3 w-24" />
            <Block className="mb-4 h-10 w-3/4" />
            <Block className="mb-7 h-6 w-32" />
            <Block className="mb-3 h-3 w-24" />
            <div className="mb-7 flex gap-2">
              {[0, 1, 2, 3].map((item) => <Block key={item} className="h-10 w-12 rounded-md" />)}
            </div>
            <Block className="h-12 w-48" />
          </div>
        </section>
      ) : variant === "editor" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <EditorContentSkeleton />
        </section>
      ) : variant === "cart" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <CartContentSkeleton />
        </section>
      ) : variant === "grid" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <ProductGridSkeleton />
        </section>
      ) : variant === "form" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <CheckoutContentSkeleton />
        </section>
      ) : variant === "account" ? (
        <section className="mx-auto max-w-2xl px-5 py-12 md:py-20">
          <PageHeading />
          <div className="space-y-6 rounded-xl border border-line bg-card p-7">
            <Block className="h-12 w-full" />
            <Block className="h-12 w-full" />
            <Block className="h-11 w-48" />
          </div>
        </section>
      ) : variant === "dashboard" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-16">
          <PageHeading />
          <AdminContentSkeleton />
        </section>
      ) : variant === "orders" ? (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <OrdersContentSkeleton />
        </section>
      ) : variant === "article" ? (
        <article className="mx-auto max-w-3xl px-5 py-12 md:py-20">
          <PageHeading />
          <Block className="mb-5 h-5 w-full" />
          <Block className="mb-5 h-5 w-full" />
          <Block className="mb-5 h-5 w-5/6" />
          <Block className="mt-10 aspect-video w-full rounded-xl" />
        </article>
      ) : (
        <section className="mx-auto max-w-7xl px-[7%] py-10 md:py-[60px]">
          <PageHeading />
          <div className="grid gap-6 md:grid-cols-2">
            <Block className="aspect-video w-full rounded-xl" />
            <div className="space-y-5 py-5">
              <Block className="h-4 w-full" />
              <Block className="h-4 w-5/6" />
              <Block className="h-4 w-2/3" />
              <Block className="mt-8 h-12 w-44" />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
