import React,{useEffect,useState} from 'react';
import API,{safeGet} from '../api';
export default function PurchaseOrders(){ const [orders,setOrders]=useState([]); useEffect(()=> safeGet('/procurement/purchase_orders','purchase_orders').then(setOrders),[]);
  async function approve(id){ try{ const res = await API.post(`/procurement/purchase_orders/${id}/approve`, {approver:'Manager'}); setOrders(prev=> prev.map(o=> o.id===id? res.data : o)); }catch(e){ alert('Approve failed') } }
  return (<div className='card'><h3>Purchase Orders</h3><table className='table'><thead><tr><th>ID</th><th>Vendor</th><th>Total</th><th>Approval</th><th>Action</th></tr></thead><tbody>{orders.map(o=> <tr key={o.id}><td>{o.id}</td><td>{o.vendor_name||o.vendor_id}</td><td>{o.total_amount}</td><td>{o.approval_status}</td><td>{o.approval_status!=='approved'? <button className='btn' onClick={()=>approve(o.id)}>Approve</button> : 'Approved'}</td></tr>)}</tbody></table></div>); }
