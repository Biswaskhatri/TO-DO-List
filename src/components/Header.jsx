import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const Header = () => (
  <div className="text-center mb-8">
    <h1 className="text-5xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
      <CheckCircle2 className="text-indigo-600" size={48} />
      TaskFlow Pro
    </h1>
    <p className="text-gray-600">Organize your life with intelligent task management</p>
  </div>
);

export default Header;
