import React from 'react';
import Layout from '../../components/ui/Layout';

const PGDashboard = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              AI Risk Assessment Center (PG)
            </h1>
            <p className="text-sm md:text-base text-muted-foreground cosmic-text">
              Automated student risk analysis with AI-powered intervention recommendations for PG students.
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center h-96">
          <h2 className="text-2xl text-muted-foreground">PG Dashboard Coming Soon</h2>
        </div>
      </div>
    </Layout>
  );
};

export default PGDashboard;
