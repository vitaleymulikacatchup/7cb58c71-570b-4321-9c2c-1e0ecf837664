"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import FooterBase from '@/components/sections/footer/FooterBase';
import { useProductCatalog } from "@/hooks/useProductCatalog";

export default function ShopPage() {
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="bounce-effect"
                defaultTextAnimation="background-highlight"
                borderRadius="pill"
                contentWidth="mediumSmall"
                sizing="largeSmallSizeLargeTitles"
                background="grid"
                cardStyle="layered-gradient"
                primaryButtonStyle="primary-glow"
                secondaryButtonStyle="glass"
                headingFontWeight="light"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleFullscreen
                            brandName="Kyka"
                            navItems={[
                                { name: "Home", id: "/" },
                                { name: "Shop", id: "/shop" }
                            ]}
                            bottomLeftText="Premium Coffee Roasters"
                            bottomRightText="hello@kyka.coffee"
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading products...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBase
                            logoText="Kyka Coffee"
                            copyrightText="© 2025 Kyka Coffee Co. | Crafted with passion."
                            columns={[
                                {
                                    title: "Shop",                                    items: [
                                        { label: "All Coffee", href: "#products" },
                                        { label: "Single Origins", href: "#products" },
                                        { label: "Blends", href: "#products" },
                                        { label: "Brewing Gear", href: "#products" }
                                    ]
                                },
                                {
                                    title: "Company",                                    items: [
                                        { label: "About Us", href: "#about" },
                                        { label: "Our Story", href: "#about" },
                                        { label: "Blog", href: "#blog" },
                                        { label: "Careers", href: "https://careers.kyka.coffee" }
                                    ]
                                },
                                {
                                    title: "Connect",                                    items: [
                                        { label: "Contact", href: "#contact" },
                                        { label: "Instagram", href: "https://instagram.com/kykacoffee" },
                                        { label: "Twitter", href: "https://twitter.com/kykacoffee" },
                                        { label: "Email", href: "mailto:hello@kyka.coffee" }
                                    ]
                                }
                            ]}
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="bounce-effect"
            defaultTextAnimation="background-highlight"
            borderRadius="pill"
            contentWidth="mediumSmall"
            sizing="largeSmallSizeLargeTitles"
            background="grid"
            cardStyle="layered-gradient"
            primaryButtonStyle="primary-glow"
            secondaryButtonStyle="glass"
            headingFontWeight="light"
        >
            <ReactLenis root>
                <div id="navbar" data-section="navbar">
                    <NavbarStyleFullscreen
                        brandName="Kyka"
                        navItems={[
                            { name: "Home", id: "/" },
                            { name: "Shop", id: "/shop" }
                        ]}
                        bottomLeftText="Premium Coffee Roasters"
                        bottomRightText="hello@kyka.coffee"
                    />
                </div>
                <div id="productCatalog" data-section="productCatalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterBase
                        logoText="Kyka Coffee"
                        copyrightText="© 2025 Kyka Coffee Co. | Crafted with passion."
                        columns={[
                            {
                                title: "Shop",                                items: [
                                    { label: "All Coffee", href: "#products" },
                                    { label: "Single Origins", href: "#products" },
                                    { label: "Blends", href: "#products" },
                                    { label: "Brewing Gear", href: "#products" }
                                ]
                            },
                            {
                                title: "Company",                                items: [
                                    { label: "About Us", href: "#about" },
                                    { label: "Our Story", href: "#about" },
                                    { label: "Blog", href: "#blog" },
                                    { label: "Careers", href: "https://careers.kyka.coffee" }
                                ]
                            },
                            {
                                title: "Connect",                                items: [
                                    { label: "Contact", href: "#contact" },
                                    { label: "Instagram", href: "https://instagram.com/kykacoffee" },
                                    { label: "Twitter", href: "https://twitter.com/kykacoffee" },
                                    { label: "Email", href: "mailto:hello@kyka.coffee" }
                                ]
                            }
                        ]}
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}