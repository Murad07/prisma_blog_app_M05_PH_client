import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-1 flex-col gap-4 p-4">
            <Button asChild variant="secondary" disabled>
                <Link href="/dashboard/analytics/weekly">Weekly</Link>
            </Button>
            <Button asChild variant="secondary">
                <Link href="/dashboard/analytics/monthly">Monthly</Link>
            </Button>
            {children}
        </div>
    );
}