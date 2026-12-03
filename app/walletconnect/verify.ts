export type VerifyContext = {
  verified: {
    validation: "UNKNOWN" | "VALID" | "INVALID";
    isScam?: boolean;
    origin?: string;
  };
};

export type VerifyState = "domain_match" | "unverified" | "mismatch" | "threat";

export function verifyState(context: VerifyContext | undefined): VerifyState {
  if (!context) return "unverified";
  if (context.verified.isScam) return "threat";
  switch (context.verified.validation) {
    case "VALID":
      return "domain_match";
    case "INVALID":
      return "mismatch";
    default:
      return "unverified";
  }
}

export function verifyLabel(state: VerifyState): string {
  switch (state) {
    case "domain_match":
      return "Domain match";
    case "mismatch":
      return "Domain mismatch";
    case "threat":
      return "Security risk";
    default:
      return "Cannot verify this domain";
  }
}
