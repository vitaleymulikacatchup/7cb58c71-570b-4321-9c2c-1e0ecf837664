"use client";

import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import { useBlogPosts } from "@/hooks/useBlogPosts";

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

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
                <div id="nav" data-section="nav">
                    <NavbarStyleFullscreen
                        brandName="Kyka"
                        navItems={[
                            { name: "Home", id: "/" },
                            { name: "About", id: "about" },
                            { name: "Products", id: "products" },
                            { name: "Blog", id: "blog" },
                            { name: "Contact", id: "contact" }
                        ]}
                        bottomLeftText="Premium Coffee Roasters"
                        bottomRightText="hello@kyka.coffee"
                    />
                </div>

                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <div id="blog" data-section="blog">
                        <BlogCardTwo
                            blogs={posts}
                            title="Coffee Chronicles"
                            description="Discover the art of coffee roasting, brewing techniques, and the stories behind our exceptional beans"
                            textboxLayout="default"
                            useInvertedBackground={false}
                            carouselMode="buttons"
                            animationType="slide-up"
                        />
                    </div>
                )}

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