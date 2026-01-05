import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface ScoreGaugeProps {
  score: number;
}

const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  // Normalize score (assuming 300-900 range for display, or 0-100 logic)
  // Let's assume the model returns 300-900 like CIBIL, but we map to 0-100 for the gauge percentage.
  // Actually, let's keep it simple: 0-100 scale for the gauge itself, but display the raw number.
  // If the AI returns 300-900, we map 300->0 and 900->100.
  
  const normalizedValue = score > 100 ? ((score - 300) / 600) * 100 : score;
  const data = [{ name: 'score', value: normalizedValue, fill: '#4f46e5' }];

  let color = '#ef4444'; // Red
  if (normalizedValue > 40) color = '#eab308'; // Yellow
  if (normalizedValue > 70) color = '#22c55e'; // Green

  data[0].fill = color;

  return (
    <div className="relative w-64 h-64 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          innerRadius="70%" 
          outerRadius="100%" 
          barSize={20} 
          data={data} 
          startAngle={180} 
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background
            clockWise
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
        <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">Credit Index</span>
        <span className="text-5xl font-bold text-gray-800" style={{ color }}>{score}</span>
        <span className="text-xs text-gray-500 mt-1">/ 900</span>
      </div>
    </div>
  );
};

export default ScoreGauge;