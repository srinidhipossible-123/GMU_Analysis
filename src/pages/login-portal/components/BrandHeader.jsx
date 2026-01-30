import React from 'react';
import Icon from '../../../components/AppIcon';

const BrandHeader = () => {
  return (
    <div className="text-center mb-6 md:mb-8">
      <div className="flex justify-center mb-4 md:mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-accent/20 blur-2xl rounded-full animate-pulse" />
          <div className="relative p-4 md:p-6 rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 border border-accent/30">
            <Icon name="Rocket" size={48} color="var(--color-accent)" className="animate-stellar-glow" />
          </div>
        </div>
      </div>
      
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 md:mb-3">
        GMU Analytics Portal
      </h1>
      
      <p className="text-sm md:text-base lg:text-lg text-muted-foreground cosmic-text max-w-md mx-auto px-4">
        Transforming data into student success through AI-powered academic insights
      </p>
    </div>
  );
};

export default BrandHeader;