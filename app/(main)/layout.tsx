import { BottomNav } from "@/components/layout/BottomNav"

const MainLayout = (
    { children }: { children: React.ReactNode }
) => {
    return (
        <div>
            {children}
            <BottomNav />
        </div>
    )
}

export default MainLayout