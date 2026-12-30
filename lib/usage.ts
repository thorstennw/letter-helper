// Server only: it signs requests with AWS credentials.
import { createClient } from "@aws-amplifygen3/backend-client-js";
import { fromNodeProviderChain } from "@aws-sdk/credential-providers";

export type Allowance = "ok" | "visitor_limit" | "total_limit";

const UNKNOWN_ADDRESS = "unknown";

/** The last address is the one our own proxy added. Visitors can invent the ones before it. */
export function visitorAddress(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || UNKNOWN_ADDRESS;
}

export async function takeReading(address: string): Promise<Allowance> {
  const backend = createClient(process.env.AMPLIFY_BACKEND_URL!, {
    awsCredentialsProvider: fromNodeProviderChain(),
  });
  const { data, error } = await backend.rpc("use_reading", { visitor_address: address });
  if (error) throw new Error(`Could not check the allowance: ${error.message}`);
  return data as Allowance;
}
