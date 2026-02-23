import React from 'react';
import SalesDashboard from './components/SalesDashboard';

const App: React.FC = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Standalone Sales Environment</h1>
      <p>This is the isolated development environment for the Sales microfrontend.</p>
      <hr style={{ margin: '2rem 0' }} />
      <SalesDashboard />
    </div>
  );
};

export default App;