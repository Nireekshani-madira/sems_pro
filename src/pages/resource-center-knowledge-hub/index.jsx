import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ResourceHero from './components/ResourceHero';
import ResourceCategories from './components/ResourceCategories';
import FeaturedContent from './components/FeaturedContent';
import InteractiveTools from './components/InteractiveTools';
import ResourceGrid from './components/ResourceGrid';
import CommunityForum from './components/CommunityForum';
import NewsletterSignup from './components/NewsletterSignup';

const ResourceCenterKnowledgeHub = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Resource Center - Knowledge Hub | SEMS Pro</title>
        <meta name="description" content="Access comprehensive HR resources, guides, tools, and community insights. Transform your HR operations with expert knowledge and best practices from SEMS Pro." />
        <meta name="keywords" content="HR resources, knowledge hub, HR guides, compliance updates, ROI tools, HR community, best practices, implementation guides" />
        <meta property="og:title" content="Resource Center - Knowledge Hub | SEMS Pro" />
        <meta property="og:description" content="Your comprehensive resource center for HR transformation, best practices, and strategic workforce insights." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/resource-center-knowledge-hub" />
      </Helmet>

      <Header />
      
      <main>
        <ResourceHero 
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />
        
        <ResourceCategories 
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <FeaturedContent />
        
        <InteractiveTools />
        
        <ResourceGrid 
          searchQuery={searchQuery}
          activeCategory={activeCategory}
        />
        
        <CommunityForum />
        
        <NewsletterSignup />
      </main>
    </div>
  );
};

export default ResourceCenterKnowledgeHub;