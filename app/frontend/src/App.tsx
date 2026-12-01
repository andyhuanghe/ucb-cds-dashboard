import React, { useEffect, useState } from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

interface YearData {
  year: string; total: number; undergrad: number; applied: number; admitted: number;
  enrolled: number; acceptRate: number; grad6: number; tuition: number; fees: number;
  menUg: number; womenUg: number;
}

const API = 'http://localhost:8000/api/cds';

export default function App() {
  const [data, setData] = useState<YearData[]>([]);
  useEffect(() => { fetch(API).then(r => r.json()).then(setData); }, []);

  if (!data.length) return <div style={{ padding: 24 }}>Loading…</div>;

  const years = data.map(d => d.year);
  const opts = { responsive: true, plugins: { legend: { position: 'bottom' as const } } };

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif', maxWidth: 1280, margin: '0 auto' }}>
      <h1>UC Berkeley — Common Data Set</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px,1fr))', gap: 20 }}>
        <div><h2>Total Enrollment</h2><Bar data={{ labels: years, datasets: [{ label: 'Total Students', data: data.map(d=>d.total), backgroundColor: '#003262' }] }} options={opts} /></div>
        <div><h2>Admissions Funnel</h2><Bar data={{ labels: ['Applicants','Admitted','Enrolled'], datasets: years.map((y,i) => ({ label: y, data: [data[i].applied, data[i].admitted, data[i].enrolled], backgroundColor: ['#003262','#3a5a8a','#FDB515'][i] })) }} options={opts} /></div>
        <div><h2>Acceptance Rate</h2><Line data={{ labels: years, datasets: [{ label: 'Accept %', data: data.map(d=>d.acceptRate), borderColor: '#003262', tension: .3 }] }} options={{ ...opts, scales: { y: { min: 9, max: 13 } } }} /></div>
        <div><h2>Enrollment by Gender (Undergrad)</h2><Bar data={{ labels: years, datasets: [{ label: 'Men', data: data.map(d=>d.menUg), backgroundColor: '#003262' }, { label: 'Women', data: data.map(d=>d.womenUg), backgroundColor: '#FDB515' }] }} options={{ ...opts, scales: { x: { stacked: true }, y: { stacked: true } } }} /></div>
        <div><h2>6-Year Graduation Rate</h2><Line data={{ labels: years, datasets: [{ label: '6-yr Grad %', data: data.map(d=>d.grad6), borderColor: '#003262', tension: .3 }] }} options={{ ...opts, scales: { y: { min: 90, max: 96 } } }} /></div>
        <div><h2>Tuition + Fees</h2><Bar data={{ labels: years, datasets: [{ label: 'Tuition', data: data.map(d=>d.tuition), backgroundColor: '#003262' }, { label: 'Fees', data: data.map(d=>d.fees), backgroundColor: '#FDB515' }] }} options={{ ...opts, scales: { x: { stacked: true }, y: { stacked: true } } }} /></div>
      </div>
    </div>
  );
}
