"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="glass-elevated"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Strategy",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "ROI",
          id: "#metrics",
        },
        {
          name: "Cases",
          id: "#testimonials",
        },
      ]}
      brandName="V9 AI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="AI Strategy That Drives Real Business Results"
      description="V9 transforms how enterprises leverage artificial intelligence. From strategy to implementation, we guide you through every step of AI adoption with proven frameworks and expert execution."
      kpis={[
        {
          value: "40%",
          label: "Efficiency Gain",
        },
        {
          value: "3x",
          label: "ROI Accelerated",
        },
        {
          value: "100+",
          label: "Deployments",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Schedule Your AI Audit",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=eoge04&_wi=1"
      mediaAnimation="slide-up"
      imageAlt="modern office tech AI consultancy"
      avatars={[
        {
          src: "asset://hero-avatar-1",
          alt: "Client representative 1",
        },
        {
          src: "asset://hero-avatar-2",
          alt: "Client representative 2",
        },
        {
          src: "asset://hero-avatar-3",
          alt: "Client representative 3",
        },
        {
          src: "asset://hero-avatar-4",
          alt: "Client representative 4",
        },
        {
          src: "asset://hero-avatar-5",
          alt: "Client representative 5",
        },
      ]}
      avatarText="Trusted by 500+ leaders"
      marqueeItems={[
        {
          type: "text",
          text: "Fortune 500 Partners",
        },
        {
          type: "text",
          text: "Global Compliance",
        },
        {
          type: "text",
          text: "Scalable AI Architecture",
        },
        {
          type: "text",
          text: "Rapid Deployment",
        },
        {
          type: "text",
          text: "Predictive Analytics",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Expert Guidance"
      title="Your Partner in AI Transformation"
      description="We specialize in bridging the gap between cutting-edge AI potential and enterprise-grade operational reality. V9 is built to mitigate risk and maximize output."
      subdescription="No hype, just results. We focus on scalable, secure, and measurable AI integration."
      icon={Shield}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jl0gas&_wi=1"
      mediaAnimation="blur-reveal"
      imageAlt="abstract AI data network visualization"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Strategic Roadmap",
          description: "Custom AI maturity assessments and business alignment.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=o8dtku",
            imageAlt: "minimalist AI software dashboard interface",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=nyaq0j",
            imageAlt: "minimalist AI software dashboard interface",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=eoge04&_wi=2",
          imageAlt: "minimalist AI software dashboard interface",
        },
        {
          title: "Implementation",
          description: "Seamless integration into existing enterprise pipelines.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=mby1c7",
            imageAlt: "strategic roadmap digital tablet interface",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=sw8py6",
            imageAlt: "strategic roadmap digital tablet interface",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=jl0gas&_wi=2",
          imageAlt: "minimalist AI software dashboard interface",
        },
        {
          title: "Staff Training",
          description: "Upskilling your teams for the AI-first future.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=aqxfrq",
            imageAlt: "business team training technology software",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3ubmvn",
            imageAlt: "business team training technology software",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=4qbn56&_wi=1",
          imageAlt: "minimalist AI software dashboard interface",
        },
      ]}
      showStepNumbers={true}
      title="Full Spectrum AI Implementation"
      description="Comprehensive frameworks designed to scale with your business complexity."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Proven Impact"
      tag="Our Results"
      metrics={[
        {
          id: "m1",
          value: "150M+",
          description: "Operations Value Created",
        },
        {
          id: "m2",
          value: "28%",
          description: "Average OpEx Reduction",
        },
        {
          id: "m3",
          value: "94%",
          description: "Enterprise Adoption Success",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          role: "COO",
          company: "Global Tech",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=4qbn56&_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          role: "CTO",
          company: "InnovateBank",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=c1r0w8",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          role: "Marketing Director",
          company: "GrowthGroup",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=46ff0i",
        },
        {
          id: "4",
          name: "David Kim",
          role: "Product Manager",
          company: "DataFlow",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=5kyycq",
        },
        {
          id: "5",
          name: "Jane Smith",
          role: "Finance VP",
          company: "FinTech Corp",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=d2xqa8",
        },
      ]}
      title="Trusted by Enterprise Leaders"
      description="See why top firms choose V9 AI for their transformation journey."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Essential",
          price: "$15,000",
          subtitle: "AI Strategy Audit",
          features: [
            "Maturity assessment",
            "Gap analysis",
            "Executive briefing",
          ],
        },
        {
          id: "p2",
          badge: "Professional",
          price: "$45,000",
          subtitle: "Pilot Execution",
          features: [
            "MVP development",
            "Team training",
            "Process optimization",
          ],
        },
        {
          id: "p3",
          badge: "Enterprise",
          price: "$120,000+",
          subtitle: "Transformation Program",
          features: [
            "Full implementation",
            "Change management",
            "Custom AI models",
          ],
        },
      ]}
      title="Consulting Tiers"
      description="Flexible engagements tailored to your maturity level."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How do you ensure data security?",
          content: "We employ enterprise-grade encryption and adhere to global compliance frameworks like GDPR and ISO 27001.",
        },
        {
          id: "f2",
          title: "What's the typical timeline?",
          content: "Audits take 2 weeks, while full implementation typically spans 3-6 months depending on scope.",
        },
        {
          id: "f3",
          title: "Do you work with non-tech companies?",
          content: "Yes, we bridge the gap for firms in finance, professional services, and logistics.",
        },
      ]}
      sideTitle="Questions? We have answers."
      sideDescription="Everything you need to know about partnering with V9."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to scale your enterprise with AI? Schedule your audit today."
      buttons={[
        {
          text: "Schedule Audit",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="V9 AI"
      leftLink={{
        text: "© 2024 V9 Agency",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
