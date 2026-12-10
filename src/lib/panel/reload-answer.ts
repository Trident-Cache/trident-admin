// How the reload route answers the browser.
//
// The engine answers a configuration it refuses (one that does not load or
// validate) with 200 and `success: false`; only a busy reload is 503. Until
// 1.9.1 the route passed that 200 through, and both config pages read the
// status, so a refused reload was shown as "Configuration reloaded" while the
// old configuration kept running. A refusal is now a 422 whose `error` says
// why; an applied reload is passed through as it was.

export interface ReloadAnswer {
  status: number;
  body: Record<string, unknown>;
}

export function reloadAnswer(result: unknown): ReloadAnswer {
  const answer = (result && typeof result === 'object' ? result : {}) as Record<string, unknown>;
  if (answer.success !== false) {
    return { status: 200, body: answer };
  }
  const reason =
    typeof answer.error === 'string' && answer.error.length > 0
      ? answer.error
      : 'the engine gave no reason';
  return {
    status: 422,
    body: { ...answer, error: `Reload refused; the running configuration is kept: ${reason}` },
  };
}
