import { runFullPipeline } from './stage3_orchestrator.ts';

export function runCli(): number {
  const rep = runFullPipeline();
  console.log(JSON.stringify(rep));
  return 0;
}

if (process.argv[1]?.endsWith('cliEntrypoint.ts')) {
  process.exitCode = runCli();
}
