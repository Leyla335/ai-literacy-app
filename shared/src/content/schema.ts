/**
 * CONTRACT: the content format (Part 3).
 *
 * This is the single definition of what a mission file in content/ looks like.
 * Owner: A (feature/content-schema fills in the details and the import checks).
 * Changing a field here changes it for everyone, so do it in a small pull request
 * that all three of you review.
 */
import { z } from 'zod';

export const Who = z.string().min(1); // "loupe" or a story character id
export const Pose = z.enum(['neutral', 'think', 'happy', 'oops']);

/** Every step has an id so events and saved state can point at it. */
const base = { id: z.string().min(1), next: z.string().optional() };

export const SayStep = z.object({
  ...base,
  type: z.literal('say'),
  who: Who,
  pose: Pose.default('neutral'),
  text: z.string(),
});

export const BriefStep = z.object({
  ...base,
  type: z.literal('brief'),
  text: z.string(),
  stakes: z.string().optional(),
});

/** A place, characters and a few dialogue panels (story addition). */
export const SceneStep = z.object({
  ...base,
  type: z.literal('scene'),
  place: z.string(),
  panels: z.array(z.object({ who: Who, pose: Pose.default('neutral'), text: z.string() })).min(1),
});

export const ChatOption = z.object({ id: z.string(), label: z.string(), next: z.string() });
export const ChatStep = z.object({
  ...base,
  type: z.literal('chat'),
  start: z.string(),
  nodes: z.array(
    z.object({
      id: z.string(),
      aiReply: z.string(),
      options: z.array(ChatOption),
      allowTyping: z.boolean().default(false),
      end: z.boolean().default(false),
    }),
  ),
});

export const FolderStep = z.object({
  ...base,
  type: z.literal('folder'),
  files: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      helps: z.boolean(),
      mustNotShare: z.boolean().default(false),
      feedback: z.string().optional(),
    }),
  ),
});

export const WorkbenchStep = z.object({
  ...base,
  type: z.literal('workbench'),
  cards: z.array(z.object({ id: z.string(), text: z.string(), slot: z.string() })),
  /** key: card ids joined with "+", sorted, e.g. "audience+goal" */
  answers: z.record(z.string(), z.string()),
});

export const SortStep = z.object({
  ...base,
  type: z.literal('sort'),
  bins: z.array(z.object({ id: z.string(), label: z.string() })),
  items: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
      bin: z.string(),
      feedback: z.string().optional(),
    }),
  ),
});

export const FlawType = z.enum(['fact', 'source', 'reasoning', 'bias', 'outdated', 'other']);
export const Claim = z.object({
  id: z.string(),
  text: z.string(),
  verdict: z.enum(['correct', 'flawed']),
  flawType: FlawType.optional(),
  source: z.string().optional(), // Source id that settles it
  howToCheck: z.string().optional(),
  feedback: z.string().optional(),
});
export const ClaimsStep = z.object({
  ...base,
  type: z.literal('claims'),
  answer: z.string(), // AiAnswer id (SR21: fixed, never regenerated)
  claims: z.array(Claim).min(1),
  desk: z.enum(['search', 'drawer', 'none']).default('search'),
  drawer: z.array(z.string()).optional(), // Source ids when desk is "drawer"
  noFeedback: z.boolean().default(false), // tests (SR11)
});

/** Multiple choice (story addition). */
export const ChoiceStep = z.object({
  ...base,
  type: z.literal('choice'),
  question: z.string(),
  options: z
    .array(
      z.object({
        id: z.string(),
        text: z.string(),
        feedback: z.string().optional(),
        next: z.string().optional(),
      }),
    )
    .min(2),
  key: z.string(),
  noFeedback: z.boolean().default(false),
});

/** Free-text writing (story addition) and prompt writing (Unit 2). */
export const WriteStep = z.object({
  ...base,
  type: z.literal('write'),
  task: z.string(),
  modelAnswer: z.string().optional(),
  criteria: z.array(z.string()).optional(),
  judge: z.boolean().default(false), // score with the CLEAR judge (Part 8)
  noFeedback: z.boolean().default(false),
});

export const EstimateStep = z.object({
  ...base,
  type: z.literal('estimate'),
  setKey: z.string(),
  outOf: z.number().int().positive(),
});

export const OutcomeStep = z.object({
  ...base,
  type: z.literal('outcome'),
  ifAllCorrect: z.string(),
  ifMissed: z.string(),
  setFlags: z.record(z.string(), z.union([z.boolean(), z.string(), z.number()])).optional(),
});

export const Step = z.discriminatedUnion('type', [
  SayStep,
  BriefStep,
  SceneStep,
  ChatStep,
  FolderStep,
  WorkbenchStep,
  SortStep,
  ClaimsStep,
  ChoiceStep,
  WriteStep,
  EstimateStep,
  OutcomeStep,
]);

export const Mission = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'lowercase letters, digits and dashes only'),
  unit: z.number().int().min(1).max(4),
  set: z.string(),
  order: z.number().int().positive(),
  version: z.number().int().positive(),
  title: z.string().optional(),
  steps: z.array(Step).min(1),
});

export const AiAnswer = z.object({
  id: z.string(),
  text: z.string(),
  model: z.string(),
  generatedAt: z.string(),
});

export const Source = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.enum([
    'news',
    'map',
    'law',
    'journal',
    'encyclopedia',
    'blog',
    'forum',
    'timetable',
    'other',
  ]),
  body: z.string(),
  hidden: z.string().optional(),
  url: z.string().url().optional(),
  publisher: z.string().optional(),
  publishedOn: z.string().optional(),
  snapshotAt: z.string().optional(),
});

export type Mission = z.infer<typeof Mission>;
export type Step = z.infer<typeof Step>;
export type StepType = Step['type'];
export type Claim = z.infer<typeof Claim>;
export type AiAnswer = z.infer<typeof AiAnswer>;
export type Source = z.infer<typeof Source>;
