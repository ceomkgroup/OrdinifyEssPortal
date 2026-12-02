"use client";

import { KpisView } from "@/components/kpi/KpisView";
import { useTeamOptional } from "@/components/team/TeamCapabilitiesProvider";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { PageLoader } from "@/components/ui/Spinner";
import { useModules } from "@/components/modules/ModulesProvider";
import { Target } from "lucide-react";

export default function KpiPage() {
  const { canAccessRoute, loading } = useModules();
  const team = useTeamOptional();
  const companyOn = canAccessRoute("/kpi");
  const waiting = loading || Boolean(team?.loading);

  if (waiting) {
    return <PageLoader label="Loading KPI" hint="Checking KPI access…" />;
  }

  const allowed =
    companyOn && (!team?.capabilities || Boolean(team.capabilities.kpi?.view));

  if (!allowed) {
    return (
      <ComingSoon
        title="KPI"
        badge="Not enabled"
        description="KPI is not enabled for your account."
        icon={Target}
      />
    );
  }

  return <KpisView />;
}
