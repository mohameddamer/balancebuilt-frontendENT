import React,{useEffect,useState} from 'react'; import { safeGet } from '../api';
export default function Finance({subpage}){
  const [gl,setGl]=useState([]); const [ap,setAp]=useState([]); const [ar,setAr]=useState([]); const [cash,setCash]=useState([]);
  useEffect(()=>{ safeGet('/finance/gl_accounts','gl_accounts').then(setGl); safeGet('/finance/ap','ap').then(setAp); safeGet('/finance/ar','ar').then(setAr); safeGet('/finance/cash_accounts','cash_accounts').then(setCash); },[]);
  if(subpage==='ap') return (<div className='card'><h3>Accounts Payable</h3><table className='table'><thead><tr><th>ID</th><th>Vendor</th><th>Invoice</th><th>Amount</th></tr></thead><tbody>{ap.map(x=> <tr key={x.id}><td>{x.id}</td><td>{x.vendor_id}</td><td>{x.invoice_number}</td><td>{x.amount}</td></tr>)}</tbody></table></div>);
  if(subpage==='ar') return (<div className='card'><h3>Accounts Receivable</h3><table className='table'><thead><tr><th>ID</th><th>Customer</th><th>Invoice</th><th>Amount</th></tr></thead><tbody>{ar.map(x=> <tr key={x.id}><td>{x.id}</td><td>{x.customer_id}</td><td>{x.invoice_number}</td><td>{x.amount}</td></tr>)}</tbody></table></div>);
  if(subpage==='cash') return (<div className='card'><h3>Cash & Bank</h3><table className='table'><thead><tr><th>ID</th><th>Name</th><th>Bank</th><th>Balance</th></tr></thead><tbody>{cash.map(c=> <tr key={c.id}><td>{c.id}</td><td>{c.name}</td><td>{c.bank_name}</td><td>{c.balance}</td></tr>)}</tbody></table></div>);
  return (<div className='card'><h3>General Ledger</h3><table className='table'><thead><tr><th>Code</th><th>Name</th><th>Type</th><th>Balance</th></tr></thead><tbody>{gl.map(a=> <tr key={a.id}><td>{a.code}</td><td>{a.name}</td><td>{a.type}</td><td>{a.balance}</td></tr>)}</tbody></table></div>);
}
