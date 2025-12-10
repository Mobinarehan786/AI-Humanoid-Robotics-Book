import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';

const ModuleList = [
  {
    title: 'Module 1: Foundations of AI',
    imageUrl: 'img/undraw_docusaurus_mountain.svg',
    description: 'Understand the core concepts, history, and ethical considerations of Artificial Intelligence. Lay the groundwork for advanced topics.',
    link: '/docs/intro',
  },
  {
    title: 'Module 2: Machine Learning Essentials',
    imageUrl: 'img/undraw_docusaurus_tree.svg',
    description: 'Dive into supervised, unsupervised, and reinforcement learning. Explore algorithms like linear regression, decision trees, and clustering.',
    link: '/docs/tutorial-basics/create-a-document',
  },
  {
    title: 'Module 3: Deep Learning & Neural Networks',
    imageUrl: 'img/undraw_docusaurus_react.svg',
    description: 'Unravel the mysteries of neural networks, CNNs, RNNs, and Transformers. Build and train your first deep learning models.',
    link: '/docs/tutorial-extras/manage-docs-versions',
  },
  {
    title: 'Module 4: Natural Language Processing',
    imageUrl: 'img/undraw_docusaurus_mountain.svg',
    description: 'Explore how AI understands and generates human language. From sentiment analysis to large language models, uncover NLP\'s power.',
    link: '/docs/tutorial-basics/create-a-blog-post',
  },
  {
    title: 'Module 5: Computer Vision',
    imageUrl: 'img/undraw_docusaurus_tree.svg',
    description: 'Learn how computers \"see\" and interpret images and videos. Discover object detection, image classification, and facial recognition.',
    link: '/docs/tutorial-basics/deploy-your-site',
  },
  {
    title: 'Module 6: AI in Robotics',
    imageUrl: 'img/undraw_docusaurus_react.svg',
    description: 'Integrate AI with physical systems. Explore topics like robot navigation, manipulation, and human-robot interaction using AI.',
    link: '/docs/robotic-nervous-system/ros2-fundamentals',
  },
];

function ModuleCard({ title, imageUrl, description, link }) {
  return (
    <div className={clsx('col col--4')}> 
      <div className="module-card">
        <img className="module-card-image" src={imageUrl} alt={title} />
        <div className="module-card-content">
          <h3 className="module-card-title">{title}</h3>
          <p className="module-card-description">{description}</p>
          <Link className="module-card-button" to={link}>
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ModulesGrid() {
  return (
    <section className="modules-section">
      <div className="container">
        <h2 className="text--center margin-bottom--lg">Explore Our Modules</h2>
        <div className="row modules-grid">
          {ModuleList.map((props, idx) => (
            <ModuleCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
