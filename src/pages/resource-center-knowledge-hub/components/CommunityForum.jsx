import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityForum = () => {
  const [activeTab, setActiveTab] = useState('recent');

  const forumStats = {
    totalMembers: 5247,
    activeDiscussions: 342,
    questionsAnswered: 1856,
    expertContributors: 89
  };

  const recentDiscussions = [
    {
      id: 1,
      title: "Best practices for remote employee onboarding?",
      author: {
        name: "Sarah Chen",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        role: "HR Director",
        company: "TechFlow Inc"
      },
      category: "Onboarding",
      replies: 12,
      views: 234,
      lastActivity: "2 hours ago",
      isAnswered: true,
      tags: ["Remote Work", "Onboarding", "Best Practices"]
    },
    {
      id: 2,
      title: "SEMS Pro integration with Slack - configuration help needed",
      author: {
        name: "Michael Rodriguez",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        role: "IT Manager",
        company: "DataSync Solutions"
      },
      category: "Technical",
      replies: 8,
      views: 156,
      lastActivity: "4 hours ago",
      isAnswered: false,
      tags: ["Integration", "Slack", "Configuration"]
    },
    {
      id: 3,
      title: "Performance review templates for engineering teams",
      author: {
        name: "Jennifer Park",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        role: "People Ops",
        company: "InnovateLab"
      },
      category: "Performance",
      replies: 15,
      views: 387,
      lastActivity: "6 hours ago",
      isAnswered: true,
      tags: ["Performance", "Templates", "Engineering"]
    },
    {
      id: 4,
      title: "Compliance requirements for multi-state employees",
      author: {
        name: "David Thompson",
        avatar: "https://randomuser.me/api/portraits/men/52.jpg",
        role: "Compliance Officer",
        company: "GlobalTech Corp"
      },
      category: "Compliance",
      replies: 6,
      views: 198,
      lastActivity: "8 hours ago",
      isAnswered: false,
      tags: ["Compliance", "Multi-state", "Legal"]
    }
  ];

  const popularTopics = [
    { name: "Remote Work", count: 145, trend: "up" },
    { name: "Performance Management", count: 128, trend: "up" },
    { name: "Onboarding", count: 97, trend: "stable" },
    { name: "Compliance", count: 84, trend: "up" },
    { name: "Integration", count: 76, trend: "down" },
    { name: "Payroll", count: 63, trend: "stable" }
  ];

  const expertContributors = [
    {
      name: "Dr. Amanda Foster",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
      title: "HR Strategy Consultant",
      contributions: 156,
      helpfulAnswers: 142,
      specialties: ["Strategy", "Transformation"]
    },
    {
      name: "James Wilson",
      avatar: "https://randomuser.me/api/portraits/men/38.jpg",
      title: "SEMS Pro Implementation Expert",
      contributions: 134,
      helpfulAnswers: 128,
      specialties: ["Technical", "Implementation"]
    },
    {
      name: "Lisa Martinez",
      avatar: "https://randomuser.me/api/portraits/women/41.jpg",
      title: "Compliance & Legal Advisor",
      contributions: 98,
      helpfulAnswers: 94,
      specialties: ["Compliance", "Legal"]
    }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return { icon: 'TrendingUp', color: 'text-success' };
      case 'down': return { icon: 'TrendingDown', color: 'text-error' };
      default: return { icon: 'Minus', color: 'text-text-tertiary' };
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">Community Forum</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Connect with HR professionals, share experiences, and get expert advice from our active community
          </p>
        </div>
        
        {/* Forum Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-lg p-6 text-center shadow-brand">
            <div className="text-2xl font-bold text-primary mb-1">
              {forumStats?.totalMembers?.toLocaleString()}
            </div>
            <div className="text-sm text-text-secondary">Community Members</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-brand">
            <div className="text-2xl font-bold text-secondary mb-1">
              {forumStats?.activeDiscussions}
            </div>
            <div className="text-sm text-text-secondary">Active Discussions</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-brand">
            <div className="text-2xl font-bold text-success mb-1">
              {forumStats?.questionsAnswered?.toLocaleString()}
            </div>
            <div className="text-sm text-text-secondary">Questions Answered</div>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-brand">
            <div className="text-2xl font-bold text-accent mb-1">
              {forumStats?.expertContributors}
            </div>
            <div className="text-sm text-text-secondary">Expert Contributors</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Forum Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-brand overflow-hidden">
              {/* Forum Tabs */}
              <div className="border-b border-border">
                <div className="flex space-x-0">
                  {[
                    { id: 'recent', label: 'Recent Discussions', icon: 'Clock' },
                    { id: 'popular', label: 'Popular This Week', icon: 'TrendingUp' },
                    { id: 'unanswered', label: 'Unanswered', icon: 'HelpCircle' }
                  ]?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab?.id
                          ? 'border-primary text-primary bg-primary/5' :'border-transparent text-text-secondary hover:text-primary hover:bg-muted/50'
                      }`}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Discussion List */}
              <div className="divide-y divide-border">
                {recentDiscussions?.map((discussion) => (
                  <div key={discussion?.id} className="p-6 hover:bg-muted/30 transition-colors">
                    <div className="flex items-start space-x-4">
                      <Image
                        src={discussion?.author?.avatar}
                        alt={discussion?.author?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-lg font-semibold text-text-primary hover:text-primary cursor-pointer line-clamp-2">
                            {discussion?.title}
                          </h3>
                          
                          {discussion?.isAnswered && (
                            <div className="bg-success/10 text-success px-2 py-1 rounded-full flex items-center space-x-1 ml-4 flex-shrink-0">
                              <Icon name="CheckCircle" size={14} />
                              <span className="text-xs font-medium">Answered</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-text-secondary mb-3">
                          <span className="font-medium">{discussion?.author?.name}</span>
                          <span>•</span>
                          <span>{discussion?.author?.role} at {discussion?.author?.company}</span>
                          <span>•</span>
                          <span className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs">
                            {discussion?.category}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-3">
                          {discussion?.tags?.map((tag, index) => (
                            <span key={index} className="text-xs bg-muted text-text-tertiary px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-text-tertiary">
                            <span className="flex items-center space-x-1">
                              <Icon name="MessageCircle" size={14} />
                              <span>{discussion?.replies} replies</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Icon name="Eye" size={14} />
                              <span>{discussion?.views} views</span>
                            </span>
                          </div>
                          
                          <span className="text-sm text-text-tertiary">
                            {discussion?.lastActivity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-6 border-t border-border text-center">
                <Button variant="outline">
                  View All Discussions
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Topics */}
            <div className="bg-white rounded-xl shadow-brand p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Hash" size={18} />
                <span>Popular Topics</span>
              </h3>
              
              <div className="space-y-3">
                {popularTopics?.map((topic, index) => {
                  const trendInfo = getTrendIcon(topic?.trend);
                  return (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <span className="text-text-primary font-medium">{topic?.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-text-tertiary">{topic?.count}</span>
                        <Icon name={trendInfo?.icon} size={14} className={trendInfo?.color} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Expert Contributors */}
            <div className="bg-white rounded-xl shadow-brand p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
                <Icon name="Award" size={18} />
                <span>Expert Contributors</span>
              </h3>
              
              <div className="space-y-4">
                {expertContributors?.map((expert, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Image
                      src={expert?.avatar}
                      alt={expert?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-text-primary text-sm">{expert?.name}</h4>
                      <p className="text-xs text-text-secondary mb-1">{expert?.title}</p>
                      
                      <div className="flex items-center space-x-3 text-xs text-text-tertiary">
                        <span>{expert?.contributions} posts</span>
                        <span>•</span>
                        <span className="text-success">{expert?.helpfulAnswers} helpful</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {expert?.specialties?.map((specialty, idx) => (
                          <span key={idx} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Join Community CTA */}
            <div className="bg-gradient-to-br from-primary to-secondary rounded-xl p-6 text-white text-center">
              <Icon name="Users" size={32} className="mx-auto mb-3" />
              <h3 className="text-lg font-semibold mb-2">Join the Discussion</h3>
              <p className="text-white/90 text-sm mb-4">
                Connect with 5,000+ HR professionals and get answers to your questions
              </p>
              <Button variant="secondary" size="sm" fullWidth>
                Create Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityForum;