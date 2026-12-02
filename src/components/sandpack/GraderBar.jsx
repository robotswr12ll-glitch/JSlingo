import { useRef, useState } from 'react';
import { useSandpack } from '@codesandbox/sandpack-react';
import { Play, CheckCircle2, XCircle } from 'lucide-react';

const PROBE=`
const logs=[];const original=console.log;console.log=(...args)=>{logs.push(args.map(v=>{try{return typeof v==='object'?JSON.stringify(v):String(v)}catch{return String(v)}}).join(' '));original(...args)};
function grade(c){try{if(c.type==='console'||c.type==='test'){const text=logs.join('\\n');return c.matcher==='exact'?text.trim()===c.value:new RegExp(c.value,'s').test(text)}const nodes=[...document.querySelectorAll(c.selector)];if(c.assertion==='exists')return nodes.length>0;if(c.assertion==='count')return nodes.length===Number(c.value);if(c.assertion==='text')return nodes[0]?.textContent.trim()===String(c.value);if(c.assertion==='attr')return nodes[0]?.getAttribute(c.attribute)===String(c.value);return false}catch{return false}}
window.addEventListener('message',e=>{if(e.data?.type==='JSLINGO_GRADE')parent.postMessage({type:'JSLINGO_GRADE_RESULT',results:e.data.checks.map(c=>({label:c.label,pass:grade(c)}))},'*')});`;

export default function GraderBar({checks=[],onGraded,disabled=false}){
 const {sandpack}=useSandpack();const[results,setResults]=useState([]);const[running,setRunning]=useState(false);const[srcdoc,setSrcdoc]=useState('');const localFrame=useRef(null);
 const runRemote=remote=>new Promise(resolve=>{
  const source=sandpack.files['/index.js']?.code||'';const css=sandpack.files['/styles.css']?.code||'';
  let html=sandpack.files['/index.html']?.code||'<!doctype html><html><body></body></html>';
  html=html.replace(/<script[^>]*src=["'][^"']*index\.js["'][^>]*><\/script>/g,'').replace(/<link[^>]*stylesheet[^>]*>/g,'');
  const tests=remote.filter(check=>check.type==='test').map(check=>check.code).join('\n');
  const executable=`<script>${PROBE}<\/script><script>try{${source}\n${tests}\n}catch(error){console.log(error.message)}<\/script>`;
  const doc=(html.includes('</body>')?html.replace('</body>',`<style>${css}</style>${executable}</body>`):html+executable);
  const timer=setTimeout(()=>{window.removeEventListener('message',listen);resolve(remote.map(item=>({...item,pass:false})));},3500);
  const listen=event=>{if(event.source!==localFrame.current?.contentWindow||event.data?.type!=='JSLINGO_GRADE_RESULT')return;clearTimeout(timer);window.removeEventListener('message',listen);resolve(event.data.results);};
  window.addEventListener('message',listen);
  localFrame.current.onload=()=>setTimeout(()=>localFrame.current?.contentWindow?.postMessage({type:'JSLINGO_GRADE',checks:remote},'*'),650);
  setSrcdoc(doc);
 });
 const grade=async()=>{
  setRunning(true);setResults([]);const source=sandpack.files['/index.js']?.code||'';
  const preliminary=checks.map(check=>({...check,pass:check.type==='source'?new RegExp(check.regex,'s').test(source):null}));
  const remote=preliminary.filter(item=>item.pass===null);const remoteResults=remote.length?await runRemote(remote):[];
  const all=preliminary.map(item=>item.pass===null?remoteResults.find(r=>r.label===item.label)||{...item,pass:false}:item);
  setResults(all);setRunning(false);onGraded(all.every(item=>item.pass));
 };
 return <div className="mt-4"><iframe ref={localFrame} srcDoc={srcdoc} title="Isolated code grader" className="hidden" sandbox="allow-scripts"/><button type="button" className="btn-blue w-full sm:w-auto" onClick={grade} disabled={disabled||running}><Play size={18} fill="currentColor"/>{running?'RUNNING…':'RUN CHECKS'}</button>{results.length>0&&<ul className="mt-3 space-y-2" aria-live="polite">{results.map((result,i)=><li key={i} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${result.pass?'bg-[#EAF8DF] text-dark-green':'bg-red/10 text-[#C43D3D]'}`}>{result.pass?<CheckCircle2 size={18}/>:<XCircle size={18}/>} {result.label}</li>)}</ul>}</div>;
}
