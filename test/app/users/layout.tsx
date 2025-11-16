export default function UsersLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <h1 style={{ color: "blue" }}>Users Layout</h1>
        {children}
        </>
    );
}   