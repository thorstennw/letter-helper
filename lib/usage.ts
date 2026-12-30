// Server only: it signs requests with AWS credentials.
import { createClient } from "@aws-amplifygen3/backend-client-js";
import { fromNodeProviderChain } from "@aws-sdk/credential-providers";

export type Allowance = "ok" | "visitor_limit" | "total_limit";

const UNKNOWN_ADDRESS = "unknown";

/**
 * CloudFront sets this header itself, as "address:port". Visitors can put invented addresses
 * into x-forwarded-for, and its last entry is a server of AWS.
 */
const ADDRESS_HEADER = "cloudfront-viewer-address";
const PORT = /:\d+$/;

/** The port changes with each connection, so it doesn't belong to the visitor's identity. */
export function visitorAddress(headers: Headers): string {
  return headers.get(ADDRESS_HEADER)?.replace(PORT, "") || UNKNOWN_ADDRESS;
}

export async function takeReading(address: string): Promise<Allowance> {
  const backend = createClient(process.env.AMPLIFY_BACKEND_URL!, {
    awsCredentialsProvider: fromNodeProviderChain(),
  });
  const { data, error } = await backend.rpc("use_reading", { visitor_address: address });
  if (error) throw new Error(`Could not check the allowance: ${error.message}`);
  return data as Allowance;
}
