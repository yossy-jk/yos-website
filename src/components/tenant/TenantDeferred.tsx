import Link from "next/link";
import { TimeCalculator } from "./TenantCalculators";
import TenantLeadForm from "./TenantLeadForm";

// The initial form and tool explanation are present before hydration.
// Calculations, validation and sending still use the existing client components.
export default function TenantDeferred({ kind }: { kind: "time" | "health" }) {
  return <div data-tenant-deferred={kind}>
    {kind === "time" ? <TimeCalculator compact /> : <TenantLeadForm />}
    <p className="tenant-note"><Link href={kind === "time" ? "/tools/time-cost-calculator" : "/lease-health-check"}>
      {kind === "time" ? "Open the dedicated time cost calculator" : "Open the dedicated Lease Health Check"}
    </Link></p>
  </div>;
}
