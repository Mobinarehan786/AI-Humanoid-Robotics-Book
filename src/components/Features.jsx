import React from 'react';
import clsx from 'clsx';

const FeatureList = [
  {
    title: 'Beginner Friendly',
    Svg: require('../../static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        Start your AI journey with clear, concise explanations and step-by-step guides.
        No prior complex knowledge required.
      </>
    ),
  },
  {
    title: 'Comprehensive Coverage',
    Svg: require('../../static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        Dive deep into Machine Learning, Deep Learning, NLP, Computer Vision, and Robotics.
        Explore theoretical foundations and practical applications.
      </>
    ),
  },
  {
    title: 'Interactive & Engaging',
    Svg: require('../../static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        Engage with interactive examples, thought-provoking challenges, and a helpful AI chatbot.
        Learning AI has never been this fun.
      </>
    ),
  },
];

function Feature({ title, Svg, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="feature-card">
        <div className="text--center">
          <Svg className="feature-icon" role="img" />
        </div>
        <div className="text--center padding-horiz--md">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section className="features-section">
      <div className="container">
        <div className="row features-grid">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}