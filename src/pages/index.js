import React from 'react';
import { Redirect } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import HomeHero from '../components/HomeHero';
import Features from '../components/Features';
import ModulesGrid from '../components/ModulesGrid';
import ChatbotWidget from '../components/ChatbotWidget';

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomeHero />
      <main>
        <Features />
        <ModulesGrid />
        <ChatbotWidget />
      </main>
    </Layout>
  );
}