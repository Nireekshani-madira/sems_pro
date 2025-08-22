import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import DemoRequestQualification from './pages/demo-request-qualification';
import CustomerSuccessStories from './pages/customer-success-stories';
import ResourceCenterKnowledgeHub from './pages/resource-center-knowledge-hub';
import SolutionsByIndustry from './pages/solutions-by-industry';
import HomepageHRPlatform from './pages/homepage-hr-platform';
import ProductOverviewFeatureShowcase from './pages/product-overview-feature-showcase';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CustomerSuccessStories />} />
        <Route path="/demo-request-qualification" element={<DemoRequestQualification />} />
        <Route path="/customer-success-stories" element={<CustomerSuccessStories />} />
        <Route path="/resource-center-knowledge-hub" element={<ResourceCenterKnowledgeHub />} />
        <Route path="/solutions-by-industry" element={<SolutionsByIndustry />} />
        <Route path="/homepage-hr-platform" element={<HomepageHRPlatform />} />
        <Route path="/product-overview-feature-showcase" element={<ProductOverviewFeatureShowcase />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
