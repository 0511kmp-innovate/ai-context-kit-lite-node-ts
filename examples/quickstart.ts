import { runFullPipeline } from '../src/stage3_orchestrator.ts';
const rep = runFullPipeline();
console.log(rep.permanentId, rep.accepted, rep.primaryMetric.toFixed(6), rep.novelMetric.toFixed(6));
