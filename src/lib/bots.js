import { mondayIn } from './dates';
import { fromZonedTime } from 'date-fns-tz';

const NAMES = ['ByteBandit','LoopLuna','ConstCarl','AsyncAri','PixelPia','DebugDan','MochaMina','ScriptSage','NullNico','RubyRex','CommaCam','QueryQuinn','DOMDara','FetchFinn','CacheKai','SyntaxSol','BranchBea','TokenTheo','MapleMoe','PromisePaz','CursorCleo','LambdaLou','StackStevie','NpmNora','BitByBit','GitGudGus','JavaJules','KernelKira','ModuloMax','HoverHank','PascalPip','RecursionRae','TernaryTess','VectorVic','WidgetWren','KernelKen','DataDrew','ProtoPoppy','ServerSam','CookieCody','LambdaLiv','ConsoleCole','EventElsie','FlexFelix','GridGail','ScriptSid','BinaryBo','ArrayAri','EmojiEm','ChipCleo','CodecCruz','MongoMoe','HookHana','CryptoCy','JsonJae','QueryKai','PixelPax','SassSana','ViteVera','NodeNell','ReactRio'];
const AVATARS = ['🦊','🐼','🐸','🐨','🦁','🐯','🐙','🦄','🐝','🦉','🐳','🦖'];
export const TIERS = ['Bronze','Silver','Gold','Sapphire','Ruby','Emerald','Amethyst','Pearl','Obsidian','Diamond'];

function random(seed) {
  let value = seed % 2147483647;
  return () => { value = value * 16807 % 2147483647; return (value - 1) / 2147483646; };
}
function seedFrom(text) { return [...text].reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 42) >>> 0; }

export function createCohort(week, averageXP = 20) {
  const rand = random(seedFrom(week));
  const names = [...NAMES].sort(() => rand() - .5).slice(0, 29);
  return names.map((name, index) => {
    const personality = ['grinder','casual','spiky'][Math.floor(rand() * 3)];
    const multiplier = .3 + rand() * 1.3;
    const dailyRate = Math.max(4, Math.round(averageXP * multiplier));
    return { id: `${week}-${index}`, name, avatar: AVATARS[Math.floor(rand() * AVATARS.length)], personality, dailyRate, weekXP: 0 };
  });
}

export function tickBots(bots, timezone, now = new Date()) {
  const week = mondayIn(timezone, now);
  const start = fromZonedTime(`${week}T00:00:00`, timezone);
  const elapsedDays = Math.max(0, Math.min(7, (now - start) / 86400000));
  return bots.map((bot, index) => {
    const variation = ((index * 17 + Math.floor(elapsedDays * 3)) % 9) / 30;
    const latePush = bot.personality === 'grinder' && elapsedDays > 5.5 ? 1.45 : 1;
    const spiky = bot.personality === 'spiky' ? (Math.floor(elapsedDays + index) % 3 === 0 ? 1.5 : .55) : 1;
    return { ...bot, weekXP: Math.round(bot.dailyRate * elapsedDays * latePush * spiky * (1 + variation)) };
  });
}

export function rankFor(userXP, bots) {
  return 1 + bots.filter(bot => bot.weekXP > userXP).length;
}
export function promotionSize(tier) {
  return ({ Bronze: 20, Silver: 15, Gold: 15, Sapphire: 10, Ruby: 10, Emerald: 7, Amethyst: 7, Pearl: 7, Obsidian: 5 })[tier] || 30;
}
