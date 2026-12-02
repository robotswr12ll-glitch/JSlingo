import LeagueRow from './LeagueRow';
import { promotionSize } from '../../lib/bots';
export default function LeaguePanel({bots,userXP,tier,username}){
 const entries=[...bots,{id:'user',name:username,avatar:'🦉',weekXP:userXP,isUser:true}].sort((a,b)=>b.weekXP-a.weekXP);const promotion=promotionSize(tier);
 return <div className="overflow-hidden rounded-2xl border-2 border-line bg-white"><div className="bg-[#16A34A] px-4 py-2 text-center text-xs font-black uppercase tracking-widest text-white">Top {promotion} advance to the next league</div>{entries.map((entry,index)=><LeagueRow key={entry.id} entry={entry} rank={index+1} zone={index<promotion?'promotion':index>=25?'demotion':'safe'}/>)}</div>;
}
