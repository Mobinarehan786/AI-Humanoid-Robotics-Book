import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import AnimatedBlobs from './AnimatedBlobs';

export default function HomeHero() {
  return (
    <header className="hero-section">
      <AnimatedBlobs />
      <div className="container">
        <h1 className="hero-title">AI Learning Book</h1>
        <p className="hero-subtitle">
          Your comprehensive guide to the rapidly evolving world of Artificial Intelligence.
          From foundational concepts to cutting-edge applications, explore the future of AI.
        </p>
        <div className="hero-buttons">
          <Link
            className={clsx('button button--primary button--lg')}
            to="/docs/intro">
            Start Reading
          </Link>
          <Link
            className={clsx('button button--secondary button--lg')}
            to="/blog">
            Latest Updates
          </Link>
        </div>
      </div>
    </header>
  );
}