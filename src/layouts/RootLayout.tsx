import { Suspense } from "react";
import { Outlet, useNavigation } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

const RootLayout = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";

    return (
        <div className="min-h-screen bg-gray-50">

            {isLoading && (
                <div className="fixed top-0 left-0 w-full h-1 bg-orange-500 z-50 animate-pulse" />
            )}

            <Header />

            <main className={isLoading ? "opacity-50 transition-opacity" : "opacity-100"}>
                <Suspense fallback={
                    <div className="flex items-center justify-center min-h-[60vh]">
                        <div className="w-8 h-8 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
                    </div>
                }>
                    <Outlet />
                </Suspense>
            </main>

            <Footer />
        </div>
    );
};

export default RootLayout;