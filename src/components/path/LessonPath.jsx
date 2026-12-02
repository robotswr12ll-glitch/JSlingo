import { CURRICULUM, UNITS } from '../../data/curriculum';
import UnitSection from './UnitSection';
export default function LessonPath(){return <div>{UNITS.map(unit=>{const start=CURRICULUM.findIndex(l=>l.unit===unit.id);return <UnitSection key={unit.id} unit={unit} lessons={CURRICULUM.filter(l=>l.unit===unit.id)} startIndex={start}/>})}</div>}
