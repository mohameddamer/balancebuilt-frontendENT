import React, {useEffect,useState} from 'react';
import { safeGet } from '../api';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function Dashboard(){
  const [pl,setPl]=useState([]); const [kpis,setKpis]=useState([]);
  useEffect(()=>{ safeGet('/finance/pl_snapshots','pl_snapshots').then(setPl); safeGet('/finance/kpis','kpis').then(setKpis); },[]);
  const data = pl.map(p=>({name:p.period_end? p.period_end.slice(0,10):'', revenue:p.total_revenue, cogs:p.cogs, net:p.net_profit}));
  const totalRev = data.reduce((s,d)=>s+(d.revenue||0),0);
  const totalNet = data.reduce((s,d)=>s+(d.net||0),0);
  return (<div><div className='kpis'><div className='kpi'><strong>Revenue</strong><div>$ {totalRev.toLocaleString()}</div></div><div className='kpi'><strong>Net Profit</strong><div>$ {totalNet.toLocaleString()}</div></div><div className='kpi'><strong>Gross Margin</strong><div>{kpis.find(k=>k.name.includes('Gross'))? kpis.find(k=>k.name.includes('Gross')).value+'%':'N/A'}</div></div></div><div className='card'><h3>Revenue Trend</h3><div style={{height:320}}><ResponsiveContainer><LineChart data={data}><XAxis dataKey='name'/><YAxis/><Tooltip/><Line dataKey='revenue' stroke='#0a2540'/><Line dataKey='net' stroke='#7DA9C7'/></LineChart></ResponsiveContainer></div></div></div>);
}
