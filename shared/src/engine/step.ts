import type { Mission } from '../content/schema';
import type { Action, RunState, StepResult } from './types';

/**
 * The mission engine. Placeholder until feature/engine-core (A) replaces the body.
 * The signature is the contract: do not change it without all three agreeing.
 */
export function step(_mission: Mission, _state: RunState, _action: Action): StepResult {
  throw new Error('step() is not done yet (feature/engine-core)');
}
