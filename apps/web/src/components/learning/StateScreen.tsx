'use client';
import React from 'react';
import './state-screen.css';

/**
 * Full-screen loading / error state in the kids' daylight (2026-12-06): sky
 * gradient, one cream card, a gentle icon and one gold way on. Loading screens
 * are `role=status`, errors `role=alert`. Presentational: stores nothing.
 */
export function StateScreen({kind,icon,title,detail,action}:{
 kind:'loading'|'error';icon:string;title:string;detail?:string;
 action?:{label:string;onClick:()=>void};
}){
 return <div role={kind==='error'?'alert':'status'} className="ventra-state" data-kind={kind}>
  <div className="ventra-state-card">
   <span className="ventra-state-icon" aria-hidden="true">{icon}</span>
   <strong className="ventra-state-title">{title}</strong>
   {detail&&<p className="ventra-state-detail">{detail}</p>}
   {kind==='loading'&&<span className="ventra-state-dots" aria-hidden="true"><i/><i/><i/></span>}
   {action&&<button type="button" className="ventra-state-btn" onClick={action.onClick}>{action.label}</button>}
  </div>
 </div>;
}
