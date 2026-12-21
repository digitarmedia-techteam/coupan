import { ShieldCheck, Star, Tag, Wallet } from "lucide-react";
import { Card } from "@/components/ui/Card";

const icons = { ShieldCheck, Star, Tag, Wallet };

export interface TrustItem { icon: string; title: string; caption: string; }

export function TrustBar({ items }: { items: TrustItem[] }) {
  return (
    <Card className="grid grid-cols-2 gap-6 p-6 lg:grid-cols-4">
      {items.map((item) => {
        const Icon = icons[item.icon as keyof typeof icons] ?? Tag;
        return (
          <div key={item.title} className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Icon className="size-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">{item.title}</p>
              <p className="text-xs text-body">{item.caption}</p>
            </div>
          </div>
        );
      })}
    </Card>
  );
}
