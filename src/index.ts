import { Plugin } from "@opencode/plugin";
import { SessionSearchIndex } from "./index-db.js";
import {
  SessionSearchRpc,
  type SearchSessionsInput,
  type SessionPromptsInput,
} from "./rpc.js";

const sharedIndex = new SessionSearchIndex();
let initialWarmStarted = false;

export default Plugin.define({
  id: "opencode-san",
  async setup(ctx) {
    if (!initialWarmStarted) {
      initialWarmStarted = true;
      void sharedIndex.sync(false).catch(() => void 0);
    }

    const rpcReg = await ctx.rpc.register(SessionSearchRpc, {
      search: async (input) => {
        const req = input as SearchSessionsInput;
        return sharedIndex.search(req);
      },
      prompts: async (input) => {
        const req = input as SessionPromptsInput;
        const prompts = await sharedIndex.getSessionPrompts(req.sessionId);
        return { sessionId: req.sessionId, prompts };
      },
      refresh: async () => {
        return sharedIndex.sync(true);
      },
    });

    const controller = new AbortController();
    void (async () => {
      try {
        for await (const _event of ctx.event.subscribe({
          types: [
            "session.created",
            "session.renamed",
            "session.deleted",
            "session.archived",
            "session.unarchived",
            "session.execution.started",
          ],
          signal: controller.signal,
        })) {
          sharedIndex.markDirty();
        }
      } catch {
        // Aborted on plugin unload.
      }
    })();

    return async () => {
      controller.abort();
      await rpcReg.dispose();
    };
  },
});
