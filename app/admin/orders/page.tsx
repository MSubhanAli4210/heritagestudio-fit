import Navbar from "@/components/layout/Navbar";
import AdminOrders from "@/components/admin/AdminOrders";
import { requireAdmin } from "@/lib/authorization";

export const instant = false;

export default async function AdminOrdersPage() {
  await requireAdmin();

  return (
    <main>
      <Navbar />
      <section className="mx-auto w-full max-w-7xl px-5 py-10 md:px-[7%] md:py-16">
        <p className="text-[10px] font-bold tracking-[3px] text-accent">HERITAGE STUDIO</p>
        <h1 className="mt-2 font-serif text-[clamp(36px,5vw,54px)]">Orders received</h1>
        <p className="mb-8 mt-3 max-w-2xl text-sm leading-6 text-muted">
          View recent customer orders and their delivery details.
        </p>
        <AdminOrders />
      </section>
    </main>
  );
}
