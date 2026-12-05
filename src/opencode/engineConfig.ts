// The parts of the engine config that never depend on settings or on which
// providers the user has configured, plus the shape one local model is declared
// in. serverManager adds the providers, permissions, agents and MCP servers.
// Kept free of vscode imports so the engine QA suite (test/engine) runs the
// built engine with exactly this config.
import { declaredContext } from '../core/context';
import { variantsForModel } from '../core/effort';

export const ENGINE_CONFIG_DEFAULTS = {
  // OpenCode 2 ships its todo tool behind a flag; the panel's live todo list
  // renders from it.
  experimental: { todo: true },
  // Automations (2.4) let the agent schedule prompts, scripts and shell
  // commands to run later, on a cron, or on MCP events. The panel has no UI to
  // list, pause or delete them, so nothing would show the user what is
  // scheduled, and a small local model gains tools it rarely needs.
  automations: false,
} as const;

/** What the panel knows about one model a local endpoint lists. */
export interface LocalModelInfo {
  displayName: string;
  maxContextLength?: number;
  toolUse?: boolean;
  vision?: boolean;
}

/**
 * One local model's entry under `provider.<id>.models`.
 *
 * `requested` is the `minContextLength` setting; `lifecycle` says whether the
 * endpoint loads models on request (LM Studio), which is the only case where
 * that window is ours to name (see declaredContext).
 */
export function localModelConfig(m: LocalModelInfo, requested: number, lifecycle: boolean): Record<string, unknown> {
  // OpenCode drops image attachments unless the model is declared with
  // attachment + image modality. Align the context limit with the window the
  // server actually serves so OpenCode compacts before it overflows — and
  // never declare more context than the model supports.
  const perModel = declaredContext(requested, m.maxContextLength, lifecycle);
  return {
    name: m.displayName,
    attachment: !!m.vision,
    reasoning: true,
    tool_call: m.toolUse ?? true,
    modalities: {
      input: m.vision ? ['text', 'image'] : ['text'],
      output: ['text'],
    },
    // Output budget: generous enough for reasoning models that emit long
    // <think> blocks before answering (8192 truncated them mid-thought), but
    // still a fraction of the window so input isn't crowded out.
    limit: { context: perModel, output: Math.min(32768, Math.floor(perModel / 4)) },
    // Reasoning-effort levels, selectable per message via PromptBody.variant.
    // Declared unconditionally for every model — identical for all of them —
    // so this config never depends on a user setting and changing effort never
    // needs a server restart. Naming a variant the model doesn't support is a
    // verified silent no-op, so over-declaring is free. Catalog models get no
    // such table: they publish their own.
    variants: variantsForModel(),
  };
}
