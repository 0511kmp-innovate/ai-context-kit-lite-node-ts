import { raiseDomainError } from './errors.ts';

const ALLOWED: Record<string, string[]> = {
  INIT: ['VALIDATED', 'QUARANTINED'],
  VALIDATED: ['COMPUTED', 'QUARANTINED'],
  COMPUTED: ['COMMITTED', 'ROLLED_BACK'],
  QUARANTINED: ['INIT'],
  COMMITTED: [],
  ROLLED_BACK: [],
};

export class PipelineStateMachine {
  public state = 'INIT';
  public readonly trail: string[] = ['INIT'];

  public transition(nextState: string): string {
    const allowed = ALLOWED[this.state] ?? [];
    if (!allowed.includes(nextState)) {
      raiseDomainError('ERR_INVALID_STATE_TRANSITION', `${this.state} -> ${nextState} forbidden`);
    }
    this.state = nextState;
    this.trail.push(nextState);
    return this.state;
  }
}
