/**
 * CONTRACT: the API routes and their request and response shapes.
 *
 * The server validates request bodies with these zod schemas; the client uses
 * the same types for its calls. Each route's owner fills in the handler in their
 * own branch. Grading stays on the server: MissionForStudent never contains answers.
 */
import { z } from 'zod';
import type { RunState, EngineEvent, Action } from '../engine/types';
import type { Step } from '../content/schema';

// ---------- Health (backbone) ----------
export interface HealthResponse {
  ok: true;
  users: number;
}

// ---------- Accounts (B, Part 2) ----------
export const SignupBody = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().min(1).max(60),
});
export type SignupBody = z.infer<typeof SignupBody>;

export const LoginBody = z.object({ email: z.string().email(), password: z.string().min(1) });
export type LoginBody = z.infer<typeof LoginBody>;

export interface MeResponse {
  user: { id: string; displayName: string; isParticipant: boolean; isResearcher: boolean };
  progress: { setsMastered: string[]; points: number; badges: string[]; streak: number };
}

// ---------- Missions (B routes, A engine, Part 4) ----------
/**
 * A step as the student receives it. The server strips verdicts, keys, model
 * answers and feedback before sending (feature/missions-api), so the browser
 * never holds the right answers.
 */
export type StudentStep = Step;

export interface MissionForStudent {
  id: string;
  unit: number;
  set: string;
  version: number;
  title?: string;
  steps: StudentStep[];
  run: RunState; // saved MissionRun, or a fresh one
}

export const ActionBody = z.object({
  action: z.custom<Action>((v) => typeof v === 'object' && v !== null && 'type' in v),
  events: z.array(z.custom<EngineEvent>()).max(50),
});
export type ActionBody = z.infer<typeof ActionBody>;

export interface ActionResponse {
  run: RunState;
}

export const LockInBody = z.object({
  claimId: z.string(),
  decision: z.enum(['accept', 'reject']),
  markedPart: z.string().optional(),
  confidence: z.number().int().min(0).max(10),
  msSpent: z.number().int().nonnegative(),
  clientTime: z.number(),
});
export type LockInBody = z.infer<typeof LockInBody>;

export interface LockInResponse {
  correct: boolean;
  halfRight: boolean;
  /** Empty in tests (noFeedback). */
  feedback?: { text: string; howToCheck?: string; sourceId?: string };
  points: number;
  run: RunState;
}

export interface UnitsResponse {
  units: {
    unit: number;
    sets: {
      key: string;
      missions: { id: string; title?: string; done: boolean; locked: boolean }[];
      mastered: boolean;
    }[];
  }[];
}

// ---------- Check desk (A, Part 7) ----------
export const DeskSearchQuery = z.object({
  q: z.string().min(1).max(200),
  mission: z.string().optional(),
});
export interface DeskSearchResponse {
  results: { id: string; title: string; kind: string; snippet: string }[];
}
export interface DeskSourceResponse {
  id: string;
  title: string;
  kind: string;
  body: string;
  hidden?: string; // only with ?raw=1
  url?: string;
  publisher?: string;
  publishedOn?: string;
}

// ---------- Sandbox and judge (A, Part 8) ----------
export const SandboxBody = z.object({ text: z.string().min(1).max(4000) });
export interface SandboxResponse {
  promptId: string;
  response: string;
  scores: { principle: 'C' | 'L' | 'E' | 'A' | 'R'; score: 0 | 1 | 2; reason: string }[];
  promptsLeft: number;
}

// ---------- Study mode (B, Part 9) ----------
export const ConsentBody = z.object({
  agree: z.literal(true),
  yearOfStudy: z.number().int().min(1).max(8).optional(),
  priorChatbotUse: z.string().max(200).optional(),
});
export interface ConsentResponse {
  formOrder: 'AB' | 'BA';
}

/**
 * The full route list. The server mounts one router per module; this table is the
 * checklist of what each owner implements.
 */
export const ROUTES = {
  health: 'GET /api/health',
  signup: 'POST /api/auth/signup',
  login: 'POST /api/auth/login',
  logout: 'POST /api/auth/logout',
  me: 'GET /api/me',
  units: 'GET /api/units',
  mission: 'GET /api/missions/:id',
  missionAction: 'POST /api/missions/:id/action',
  missionLockIn: 'POST /api/missions/:id/lockin',
  deskSearch: 'GET /api/desk/search',
  deskSource: 'GET /api/desk/source/:id',
  sandbox: 'POST /api/sandbox',
  consent: 'POST /api/study/consent',
  exportCsv: 'GET /api/export/:table.csv', // attempts, prompts, estimates, events
  judgeSample: 'GET /api/export/judge-sample.csv',
} as const;
