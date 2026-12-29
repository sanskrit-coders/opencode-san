import { Rpc } from "@opencode/plugin/rpc";

export interface SearchSessionsInput {
  readonly query: string;
  readonly directory?: string;
  readonly includeArchived?: boolean;
  readonly includeEphemeral?: boolean;
  readonly onlySessionIds?: readonly string[];
  readonly excludeSessionIds?: readonly string[];
  readonly limit?: number;
  readonly offset?: number;
}

export interface SessionSearchItem {
  readonly sessionId: string;
  readonly title: string;
  readonly directory: string;
  readonly timeCreated: number;
  readonly timeUpdated: number;
  readonly archived: boolean;
  readonly outcome: string;
  readonly lastModel: string;
  readonly matchSource: "title" | "prompt" | "both" | "browse";
  readonly snippet: string;
  readonly promptCount: number;
}

export interface SearchSessionsOutput {
  readonly total: number;
  readonly indexedSessions: number;
  readonly indexedPrompts: number;
  readonly items: readonly SessionSearchItem[];
}

export interface SessionPromptsInput {
  readonly sessionId: string;
}

export interface SessionPromptEntry {
  readonly messageId: string;
  readonly timeCreated: number;
  readonly text: string;
}

export interface SessionPromptsOutput {
  readonly sessionId: string;
  readonly prompts: readonly SessionPromptEntry[];
}

export interface RefreshIndexOutput {
  readonly indexedSessions: number;
  readonly indexedPrompts: number;
  readonly syncedMs: number;
}

export interface FindUnfinishedInput {
  readonly excludeSessionIds?: readonly string[];
  readonly directory?: string;
  readonly includeArchived?: boolean;
  readonly limit?: number;
}

export interface UnfinishedSessionMatch {
  readonly sessionId: string;
  readonly reason: string;
}

export interface FindUnfinishedOutput {
  readonly scanned: number;
  readonly model: string;
  readonly matches: readonly UnfinishedSessionMatch[];
}

export interface ResolveVscodeWindowInput {
  readonly targetPath: string;
}

export interface ResolveVscodeWindowOutput {
  readonly windowTarget?: string;
  readonly resolvedTarget: string;
}

export const SessionSearchRpc = Rpc.define({
  id: "opencode-san.session-search",
  methods: {
    search: {
      input: {
        type: "object",
        properties: {
          query: { type: "string" },
          directory: { type: "string" },
          includeArchived: { type: "boolean" },
          includeEphemeral: { type: "boolean" },
          onlySessionIds: { type: "array", items: { type: "string" } },
          excludeSessionIds: { type: "array", items: { type: "string" } },
          limit: { type: "integer" },
          offset: { type: "integer" },
        },
        required: ["query"],
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          total: { type: "integer" },
          indexedSessions: { type: "integer" },
          indexedPrompts: { type: "integer" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                sessionId: { type: "string" },
                title: { type: "string" },
                directory: { type: "string" },
                timeCreated: { type: "integer" },
                timeUpdated: { type: "integer" },
                archived: { type: "boolean" },
                outcome: { type: "string" },
                lastModel: { type: "string" },
                matchSource: { type: "string" },
                snippet: { type: "string" },
                promptCount: { type: "integer" },
              },
              required: [
                "sessionId",
                "title",
                "directory",
                "timeCreated",
                "timeUpdated",
                "archived",
                "outcome",
                "lastModel",
                "matchSource",
                "snippet",
                "promptCount",
              ],
              additionalProperties: false,
            },
          },
        },
        required: ["total", "indexedSessions", "indexedPrompts", "items"],
        additionalProperties: false,
      },
    },
    prompts: {
      input: {
        type: "object",
        properties: {
          sessionId: { type: "string" },
        },
        required: ["sessionId"],
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          sessionId: { type: "string" },
          prompts: {
            type: "array",
            items: {
              type: "object",
              properties: {
                messageId: { type: "string" },
                timeCreated: { type: "integer" },
                text: { type: "string" },
              },
              required: ["messageId", "timeCreated", "text"],
              additionalProperties: false,
            },
          },
        },
        required: ["sessionId", "prompts"],
        additionalProperties: false,
      },
    },
    refresh: {
      input: {
        type: "object",
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          indexedSessions: { type: "integer" },
          indexedPrompts: { type: "integer" },
          syncedMs: { type: "integer" },
        },
        required: ["indexedSessions", "indexedPrompts", "syncedMs"],
        additionalProperties: false,
      },
    },
    findUnfinished: {
      input: {
        type: "object",
        properties: {
          excludeSessionIds: { type: "array", items: { type: "string" } },
          directory: { type: "string" },
          includeArchived: { type: "boolean" },
          limit: { type: "integer" },
        },
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          scanned: { type: "integer" },
          model: { type: "string" },
          matches: {
            type: "array",
            items: {
              type: "object",
              properties: {
                sessionId: { type: "string" },
                reason: { type: "string" },
              },
              required: ["sessionId", "reason"],
              additionalProperties: false,
            },
          },
        },
        required: ["scanned", "model", "matches"],
        additionalProperties: false,
      },
    },
    resolveVscodeWindow: {
      input: {
        type: "object",
        properties: {
          targetPath: { type: "string" },
        },
        required: ["targetPath"],
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          windowTarget: { type: "string" },
          resolvedTarget: { type: "string" },
        },
        required: ["resolvedTarget"],
        additionalProperties: false,
      },
    },
  },
  events: {},
});
