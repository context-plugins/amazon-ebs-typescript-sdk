import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the exception. */
export const ReasonAccountthrottled = {
  AccountThrottled: "ACCOUNT_THROTTLED",
  DependencyRequestThrottled: "DEPENDENCY_REQUEST_THROTTLED",
  ResourceLevelThrottle: "RESOURCE_LEVEL_THROTTLE",
} as const;
export type ReasonAccountthrottled =
  | (typeof ReasonAccountthrottled)[keyof typeof ReasonAccountthrottled]
  | (string & {});

export const reasonAccountthrottledSchema: EnumSchema<ReasonAccountthrottled> =
  s.enumOf<ReasonAccountthrottled>(ReasonAccountthrottled);
