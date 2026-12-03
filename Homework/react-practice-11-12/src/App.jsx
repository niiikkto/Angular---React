import { useState } from 'react';
import LoginForm from './components/LoginForm';
import OrderForm from './components/OrderForm';
import PostsSection from './components/PostsSection';

function App() {
  const [activeTab, setActiveTab] = useState('forms');

  return (
    <div className="container">
      <div className="tabs">
        <button
          className={activeTab === 'forms' ? 'primary' : ''}
          onClick={() => setActiveTab('forms')}
        >
          Часть 11: React Hook Form + Zod
        </button>
        <button
          className={activeTab === 'queries' ? 'primary' : ''}
          onClick={() => setActiveTab('queries')}
        >
          Часть 12: TanStack Query
        </button>
      </div>

      {activeTab === 'forms' ? (
        <div>
          <LoginForm />
          <OrderForm />
        </div>
      ) : (
        <PostsSection />
      )}
    </div>
  );
}

export default App;