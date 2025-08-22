import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterSection = ({ activeFilters, onFilterChange, onClearFilters }) => {
  const filterCategories = [
    {
      id: 'company-size',
      label: 'Company Size',
      options: [
        { value: 'startup', label: '10-50 employees', count: 45 },
        { value: 'mid-size', label: '51-200 employees', count: 78 },
        { value: 'enterprise', label: '200+ employees', count: 32 }
      ]
    },
    {
      id: 'industry',
      label: 'Industry',
      options: [
        { value: 'technology', label: 'Technology', count: 89 },
        { value: 'healthcare', label: 'Healthcare', count: 34 },
        { value: 'finance', label: 'Finance', count: 28 },
        { value: 'retail', label: 'Retail', count: 22 },
        { value: 'manufacturing', label: 'Manufacturing', count: 18 }
      ]
    },
    {
      id: 'use-case',
      label: 'Primary Use Case',
      options: [
        { value: 'automation', label: 'Process Automation', count: 67 },
        { value: 'analytics', label: 'HR Analytics', count: 45 },
        { value: 'compliance', label: 'Compliance Management', count: 38 },
        { value: 'performance', label: 'Performance Tracking', count: 52 }
      ]
    }
  ];

  const hasActiveFilters = Object.values(activeFilters)?.some(filters => filters?.length > 0);

  return (
    <section className="bg-muted py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">Find Relevant Success Stories</h2>
            <p className="text-text-secondary">Filter by company characteristics to see similar transformations</p>
          </div>
          
          {hasActiveFilters && (
            <Button 
              variant="outline" 
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
              className="mt-4 lg:mt-0"
            >
              Clear All Filters
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filterCategories?.map((category) => (
            <div key={category?.id} className="bg-white rounded-xl p-6 shadow-subtle">
              <h3 className="font-semibold text-text-primary mb-4 flex items-center">
                <Icon name="Filter" size={16} className="mr-2 text-secondary" />
                {category?.label}
              </h3>
              
              <div className="space-y-3">
                {category?.options?.map((option) => {
                  const isActive = activeFilters?.[category?.id]?.includes(option?.value);
                  
                  return (
                    <label 
                      key={option?.value}
                      className="flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={isActive}
                          onChange={(e) => onFilterChange(category?.id, option?.value, e?.target?.checked)}
                          className="w-4 h-4 text-secondary border-border rounded focus:ring-secondary focus:ring-2"
                        />
                        <span className={`ml-3 text-sm ${isActive ? 'text-text-primary font-medium' : 'text-text-secondary'} group-hover:text-text-primary transition-colors`}>
                          {option?.label}
                        </span>
                      </div>
                      <span className="text-xs text-text-tertiary bg-muted px-2 py-1 rounded-full">
                        {option?.count}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FilterSection;