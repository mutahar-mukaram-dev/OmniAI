import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BentoFeatures from "./components/BentoFeatures";
import IntegrationsDemo from "./components/IntegrationsDemo";
import WorkflowSection from "./components/WorkflowSection";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Global Navigation Bar */}
      <Header />

      <main className="flex-grow">
        {/* Hero Section & Interactive Dashboard Simulator */}
        <Hero />

        {/* Bento Grid Feature Layout */}
        <BentoFeatures />

        {/* Playground Tabbed Simulator */}
        <IntegrationsDemo />

        {/* Timeline Process Workflow */}
        <WorkflowSection />

        {/* Toggle Pricing Matrix */}
        <Pricing />
      </main>

      {/* Structured Footer Directory */}
      <Footer />
    </>
  );
}
