import React, { useState } from 'react';
import UGDashboard from './UGDashboard';
import PGDashboard from './PGDashboard';
import Button from '../../components/ui/Button';

const AIRiskAssessmentCenter = () => {
  const [dashboard, setDashboard] = useState('ug'); // 'ug' or 'pg'

  return (
    <div>
      <div className="flex justify-end p-4">
        <div className="flex gap-2">
          <Button
            variant={dashboard === 'ug' ? 'default' : 'outline'}
            onClick={() => setDashboard('ug')}
          >
            UG Dashboard
          </Button>
          <Button
            variant={dashboard === 'pg' ? 'default' : 'outline'}
            onClick={() => setDashboard('pg')}
          >
            PG Dashboard
          </Button>
        </div>
      </div>
      {dashboard === 'ug' ? <UGDashboard /> : <PGDashboard />}
    </div>
  );
};

export default AIRiskAssessmentCenter;