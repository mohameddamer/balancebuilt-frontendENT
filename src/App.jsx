import React, {useState} from 'react';
import Dashboard from './components/Dashboard';
import Vendors from './components/Vendors';
import Products from './components/Products';
import Warehouses from './components/Warehouses';
import PurchaseOrders from './components/PurchaseOrders';
import SalesOrders from './components/SalesOrders';
import Inventory from './components/Inventory';
import Reports from './components/Reports';
import Finance from './components/Finance';
import Upload from './components/Upload';
import SearchResults from './components/SearchResults';
export default function App(){ const [page,setPage]=useState('dashboard'); const [searchResults,setSearchResults]=useState(null);
  return (<div className="app">
    <div className="sidebar">
      <div className="logo">Balance Built</div>
      <div className="search"><input placeholder="Search vendors, products, POs, invoices..." onKeyDown={e=>{ if(e.key==='Enter'){ fetch((import.meta.env.VITE_BACKEND_URL||'http://localhost:8000')+'/search/q/'+encodeURIComponent(e.target.value)).then(r=>r.json()).then(setSearchResults); setPage('search'); } }} /></div>
      <div className="nav">
        <div className="section">MAIN</div>
        <a href="#" onClick={e=>{e.preventDefault();setPage('dashboard')}}>Dashboard</a>
        <div className="section">FINANCE</div>
        <a href="#" onClick={e=>{e.preventDefault();setPage('finance')}}>General Ledger</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('ap')}}>Accounts Payable</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('ar')}}>Accounts Receivable</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('cash')}}>Cash & Bank</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('budgeting')}}>Budgeting</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('fixedassets')}}>Fixed Assets</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('costing')}}>Cost Accounting</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('credit')}}>Credit & Collections</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('tax')}}>Tax</a>
        <div className="section">SUPPLY CHAIN</div>
        <a href="#" onClick={e=>{e.preventDefault();setPage('vendors')}}>Vendors</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('products')}}>Products</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('warehouses')}}>Warehouses</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('inventory')}}>Inventory Management</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('purchase_orders')}}>Purchase Orders</a>
        <a href="#" onClick={e=>{e.preventDefault();setPage('sales_orders')}}>Sales Orders</a>
        <div className="section">REPORTS</div>
        <a href="#" onClick={e=>{e.preventDefault();setPage('reports')}}>Reports</a>
        <div className="section">TOOLS</div>
        <a href="#" onClick={e=>{e.preventDefault();setPage('upload')}}>Upload CSV</a>
      </div>
    </div>
    <div className="content">
      <div className="header"><h2>Finance & Supply Chain - Balance Built</h2></div>
      {page==='dashboard'&&<Dashboard/>}
      {page==='finance'&&<Finance/>}
      {page==='ap'&&<Finance subpage='ap'/>}
      {page==='ar'&&<Finance subpage='ar'/>}
      {page==='cash'&&<Finance subpage='cash'/>}
      {page==='vendors'&&<Vendors/>}
      {page==='products'&&<Products/>}
      {page==='warehouses'&&<Warehouses/>}
      {page==='inventory'&&<Inventory/>}
      {page==='purchase_orders'&&<PurchaseOrders/>}
      {page==='sales_orders'&&<SalesOrders/>}
      {page==='reports'&&<Reports/>}
      {page==='upload'&&<Upload/>}
      {page==='search'&&<SearchResults data={searchResults}/>}
    </div>
  </div>); }
