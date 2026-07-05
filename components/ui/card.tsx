import { cn } from "../../lib/utils";

type CardProps = {
  className?: string;
  children: React.ReactNode;
  id?: string;
};

export function Card({ className, children, id }: CardProps) {
  return (
    <div id={id} className={cn("rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm", className)}>
      {children}
    </div>
  );
}

export function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("p-6", className)}>{children}</div>;
}
