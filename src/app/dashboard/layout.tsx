export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div style={{ minHeight: '100vh', background: 'var(--bg-black)' }}>
            <main style={{ flex: 1, height: '100vh' }}>
                {children}
            </main>
        </div>
    );
}
