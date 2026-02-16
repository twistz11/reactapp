import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'V60', acidity: 9, strength: 5 },
  { name: 'French Press', acidity: 4, strength: 8 },
  { name: 'Aeropress', acidity: 6, strength: 7 },
  { name: 'Espresso', acidity: 7, strength: 10 },
];

function App() {
  return (
    <div className="p-8 bg-orange-50 min-h-screen">
      <h1 className="text-3xl font-bold text-brown-800 mb-6">Coffee Extraction Dashboard</h1>
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl mb-4">Strength vs. Method</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="strength" fill="#6F4E37" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;