"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Coffee, Globe, Award, Users, Sparkles, Flame, CheckCircle, BookOpen, Mail } from 'lucide-react';

export default function HomePage() {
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
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Kyka"
          navItems={[
            { name: "Home", id: "/" },
            { name: "About", id: "/about" },
            { name: "Products", id: "/products" },
            { name: "Blog", id: "/blog" },
            { name: "Contact", id: "/contact" }
          ]}
          bottomLeftText="Premium Coffee Roasters"
          bottomRightText="hello@kyka.coffee"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Discover Premium Coffee Crafted with Passion"
          description="Welcome to Kyka, where we roast the finest specialty coffee beans from around the world. Every cup tells a story of passion, precision, and quality."
          tag="Specialty Coffee"
          tagIcon={Coffee}
          background={{ variant: "radial-gradient" }}
          mediaItems={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/barista-work-coffee-shop_158595-2333.jpg",              imageAlt: "Specialty coffee with latte art"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/barista-work-coffee-shop_158595-2328.jpg",              imageAlt: "Professional espresso machine in action"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-image-man-holds-coffee-with-heart-foam-top-view_613910-8884.jpg",              imageAlt: "Roasted premium coffee beans"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-man-pouring-milk-into-cappuccino_181624-19406.jpg",              imageAlt: "Perfect morning coffee cup"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-man-pouring-milk-into-cappuccino-cup-cafe_181624-12457.jpg",              imageAlt: "Cozy Kyka coffee shop interior"
            }
          ]}
          buttons={[
            { text: "Shop Now", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="At Kyka, we believe that great coffee is more than just a beverage—it's an experience. From bean selection to the perfect brew, every detail matters."
          useInvertedBackground={false}
          metricsAnimation="slide-up"
          metrics={[
            { icon: Globe, label: "Countries Sourced", value: "12+" },
            { icon: Award, label: "Years of Expertise", value: "15" },
            { icon: Users, label: "Happy Coffee Lovers", value: "5000+" },
            { icon: Sparkles, label: "Roasted Blends", value: "28" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Featured Coffee Collection"
          description="Explore our hand-selected, small-batch roasted coffees from the finest origins around the world."
          tag="Best Sellers"
          tagIcon={Flame}
          products={[
            {
              id: "1",              name: "Ethiopian Yirgacheffe",              price: "$18.99",              imageSrc: "https://img.b2bpic.net/free-photo/background-brown-coffee-white-black_1303-1938.jpg",              imageAlt: "Ethiopian Yirgacheffe coffee beans"
            },
            {
              id: "2",              name: "Dark Roast Blend",              price: "$16.99",              imageSrc: "https://img.b2bpic.net/free-photo/top-view-female-barista-pouring-frothed-milk-cup_23-2148824452.jpg",              imageAlt: "Dark roast espresso blend"
            },
            {
              id: "3",              name: "Light Roast Costa Rica",              price: "$17.99",              imageSrc: "https://img.b2bpic.net/free-photo/barista-pouring-milk-into-coffee-coffee-shop_1303-19413.jpg",              imageAlt: "Light roast Costa Rican coffee"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Why Choose Kyka?"
          description="Excellence in every aspect of our coffee business"
          tag="Our Commitment"
          tagIcon={CheckCircle}
          metrics={[
            {
              id: "1",              value: "100%",              title: "Ethically Sourced",              items: [
                "Direct trade with farmers",                "Fair compensation guaranteed",                "Sustainable practices"
              ]
            },
            {
              id: "2",              value: "48hrs",              title: "Roast to Ship",              items: [
                "Fresh roasted weekly",                "Peak flavor guaranteed",                "Never more than 2 weeks old"
              ]
            },
            {
              id: "3",              value: "24/7",              title: "Customer Support",              items: [
                "Expert coffee advice",                "Brewing tips included",                "Satisfaction guaranteed"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardTwo
          title="Coffee Stories & Brewing Tips"
          description="Dive into the world of specialty coffee with our expert guides, roaster stories, and brewing techniques."
          tag="Blog"
          tagIcon={BookOpen}
          blogs={[
            {
              id: "1",              category: ["Guide", "Brewing"],
              title: "The Complete Guide to Pour Over Coffee",              excerpt: "Master the art of pour over brewing with our detailed step-by-step guide. Learn the perfect water temperature, grind size, and timing.",              imageSrc: "https://img.b2bpic.net/free-photo/close-up-man-holding-cup-coffee-with-milk_23-2148366694.jpg",              imageAlt: "Pour over coffee brewing",              authorName: "Sarah Chen",              authorAvatar: "/placeholders/placeholder1.webp",              date: "15 Jan 2025"
            },
            {
              id: "2",              category: ["Origins", "Education"],
              title: "Exploring Ethiopian Coffee Regions",              excerpt: "Discover what makes Ethiopian coffee unique. From the highlands of Yirgacheffe to Sidamo's fruity notes, explore the origins.",              imageSrc: "https://img.b2bpic.net/free-photo/front-view-barista-pours-milk-into-cup-coffee_141793-17485.jpg",              imageAlt: "Ethiopian coffee regions map",              authorName: "Michael Torres",              authorAvatar: "/placeholders/placeholder1.webp",              date: "12 Jan 2025"
            },
            {
              id: "3",              category: ["Roasting", "Tips"],
              title: "Home Roasting: From Green Beans to Gold",              excerpt: "Learn the fascinating process of home coffee roasting. Everything you need to know to start roasting your own beans.",              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-holding-coffee_23-2149045715.jpg",              imageAlt: "Home coffee roasting setup",              authorName: "Emma Watson",              authorAvatar: "/placeholders/placeholder1.webp",              date: "8 Jan 2025"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          carouselMode="buttons"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get In Touch"
          tagIcon={Mail}
          title="Ready to Experience Kyka Coffee?"
          description="Join our community of coffee enthusiasts. Subscribe to our newsletter for exclusive blends, brewing tips, and special offers."
          buttons={[
            { text: "Subscribe to Newsletter", href: "mailto:hello@kyka.coffee" },
            { text: "Visit Our Shop", href: "#products" }
          ]}
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <FooterBase
        logoText="Kyka Coffee"
        copyrightText="© 2025 Kyka Coffee Co. | Crafted with passion."
        columns={[
          {
            title: "Shop",            items: [
              { label: "All Coffee", href: "#products" },
              { label: "Single Origins", href: "#products" },
              { label: "Blends", href: "#products" },
              { label: "Brewing Gear", href: "#products" }
            ]
          },
          {
            title: "Company",            items: [
              { label: "About Us", href: "#about" },
              { label: "Our Story", href: "#about" },
              { label: "Blog", href: "#blog" },
              { label: "Careers", href: "https://careers.kyka.coffee" }
            ]
          },
          {
            title: "Connect",            items: [
              { label: "Contact", href: "#contact" },
              { label: "Instagram", href: "https://instagram.com/kykacoffee" },
              { label: "Twitter", href: "https://twitter.com/kykacoffee" },
              { label: "Email", href: "mailto:hello@kyka.coffee" }
            ]
          }
        ]}
      />
    </ThemeProvider>
  );
}