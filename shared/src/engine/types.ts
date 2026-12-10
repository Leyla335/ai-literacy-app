/**
 * CONTRACT: the mission engine (Part 4).
 *
 * The engine is one pure function, step(mission, state, action) -> { state, events }.
 * It never calls the network and never reads the clock: the time comes in with the action.
 * Owner: A (feature/engine-core). The screens (C) only read RunState and send Actions.
 */

export type Decision = 'accept' | 'reject';

/** What the student has done on one claim so far. */
export interface ClaimProgress {
  decision?: Decision;
  markedPart?: string;
  confidence?: number; // 0 to 10
  checked: boolean; // opened a source before locking in
  lockedIn: boolean;
  startedAt?: number; // ms, from the action time
}

export interface RunState {
  missionId: string;
  missionVersion: number;
  stepId: string;
  /** For chat steps: the node the student is on. */
  chatNodeId?: string;
  claims: Record<string, ClaimProgress>;
  answers: Record<string, unknown>; // per step id: choice, written text, sort result, ...
  pinned: string[]; // pinned evidence, source ids
  flags: Record<string, boolean | string | number>; // story memory
  studyMode: boolean;
  done: boolean;
}

interface At {
  /** Time on the student's device, ms since epoch. */
  at: number;
}

export type Action =
  | ({ type: 'continue' } & At)
  | ({ type: 'chooseOption'; optionId: string } & At)
  | ({ type: 'typeMessage'; text: string } & At)
  | ({ type: 'attachFile'; fileId: string } & At)
  | ({ type: 'placeCard'; cardId: string; slot: string } & At)
  | ({ type: 'sortItem'; itemId: string; binId: string } & At)
  | ({ type: 'markClaim'; claimId: string; part: string } & At)
  | ({ type: 'decide'; claimId: string; decision: Decision } & At)
  | ({ type: 'setConfidence'; claimId: string; confidence: number } & At)
  | ({ type: 'lockIn'; claimId: string } & At)
  | ({ type: 'openSource'; sourceId: string; claimId?: string } & At)
  | ({ type: 'pinEvidence'; sourceId: string; passage: string } & At)
  | ({ type: 'estimate'; setKey: string; value: number } & At)
  | ({ type: 'chooseAnswer'; optionId: string } & At)
  | ({ type: 'submitText'; text: string } & At);

export type ActionType = Action['type'];

/** Events the engine asks the server to log (Part 5). */
export type EngineEventType =
  | 'mission_start'
  | 'mission_end'
  | 'step_view'
  | 'chat_choice'
  | 'source_open'
  | 'evidence_pin'
  | 'claim_mark'
  | 'decision_lock'
  | 'estimate_submit'
  | 'answer_choose'
  | 'text_submit';

export interface EngineEvent {
  type: EngineEventType;
  stepId?: string;
  payload: Record<string, unknown>;
  clientTime: number;
}

export interface StepResult {
  state: RunState;
  events: EngineEvent[];
  /** Set when the action is refused, e.g. lockIn without a confidence rating. */
  refused?: string;
}
