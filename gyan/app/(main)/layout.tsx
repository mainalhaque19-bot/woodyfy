import BottomNav from "@/components/layout/BottomNav";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col bg-black pb-20 text-white">
            {/* Header could go here */}
            <main className="flex-1">{children}</main>
            <BottomNav />
        </div>
    );
}
