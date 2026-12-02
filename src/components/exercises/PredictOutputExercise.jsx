import LessonSandpack from '../sandpack/LessonSandpack';
import { AnswerOptions } from './QuizExercise';
const files=code=>({'/index.js':{code},'/index.html':{code:'<!doctype html><html><head></head><body><p>Predict the output, then run the code.</p><script src="/index.js"></script></body></html>',readOnly:true}});
export default function PredictOutputExercise({exercise,onSubmit,locked}){return <div><LessonSandpack files={files(exercise.code)} mode="console" height={180}/><p className="my-5 text-sm font-bold text-muted">Run the code if you want proof—but make your prediction first.</p><AnswerOptions exercise={exercise} onSubmit={onSubmit} locked={locked}/></div>}
