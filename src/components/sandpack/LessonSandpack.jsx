import { useRef } from 'react';
import { SandpackProvider, SandpackLayout, SandpackCodeEditor, SandpackPreview, SandpackConsole, useSandpack } from '@codesandbox/sandpack-react';
import GraderBar from './GraderBar';

function RunButton(){const{sandpack}=useSandpack();return <button type="button" onClick={()=>sandpack.runSandpack()} className="absolute right-3 top-3 z-10 min-h-9 rounded-lg bg-white/10 px-3 font-mono text-xs font-bold text-white hover:bg-white/20">RUN ↵</button>}

export default function LessonSandpack({files,mode='console',height=300,checks,onGraded,readOnlyFiles=[],showRunButton=true}){
 const previewRef=useRef(null);const prepared={};
 Object.entries(files).forEach(([name,value])=>{const item=typeof value==='string'?{code:value}:{...value};if(readOnlyFiles.includes(name))item.readOnly=true;prepared[name]=item});
 return <div className="code-panel mt-5" style={{'--sp-layout-height':`${height}px`}}><SandpackProvider template="vanilla" theme="dark" files={prepared} options={{recompileMode:'delayed',recompileDelay:500,activeFile:'/index.js'}}><SandpackLayout style={{border:'none',borderRadius:0,background:'#011627'}}><div className="relative min-w-0 flex-1"><SandpackCodeEditor showTabs={false} showLineNumbers wrapContent style={{height,fontFamily:'JetBrains Mono, monospace',fontSize:13}}/>{showRunButton&&<RunButton/>}</div>{mode==='preview'||mode==='split'?<div ref={previewRef} className="min-w-0 flex-1 bg-white"><SandpackPreview showOpenInCodeSandbox={false} showRefreshButton sandbox="allow-scripts allow-modals allow-popups allow-forms allow-same-origin" style={{height}}/></div>:<div ref={previewRef} className="hidden"><SandpackPreview showOpenInCodeSandbox={false} showRefreshButton={false}/></div>}</SandpackLayout>{mode==='console'&&<SandpackConsole showHeader={false} style={{height:110}}/>}{checks&&<div className="bg-white p-4"><GraderBar checks={checks} previewRef={previewRef} onGraded={onGraded}/></div>}</SandpackProvider></div>;
}
