import { useState } from 'react';
import LessonSandpack from '../sandpack/LessonSandpack';
import HintBox from '../common/HintBox';
export default function WriteCodeExercise({exercise,onSubmit,locked,onHint}){
 const[showSolution,setShowSolution]=useState(false);
 const hint=tier=>{onHint(tier);if(tier===3)setShowSolution(true)};
 return <div><LessonSandpack key={showSolution?'solution':'starter'} files={showSolution?exercise.solutionFiles:exercise.starterFiles} mode={exercise.mode} checks={exercise.checks} onGraded={pass=>onSubmit(pass)} height={320}/><HintBox hints={exercise.hints} onTier={hint}/>{showSolution&&<p className="mt-3 text-sm font-bold text-blue">The solution is loaded in the editor. Run its checks, read it, then try explaining each line aloud.</p>}</div>;
}
