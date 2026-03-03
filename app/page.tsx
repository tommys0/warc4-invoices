import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex h-max w-max justify-center">
      <Button>
        <Link href="/invoices">Existující faktury</Link>
      </Button>
      <Button>
        <Link href="/invoices/create">Vytvořit fakturu</Link>
      </Button>
    </div>
  );
}
