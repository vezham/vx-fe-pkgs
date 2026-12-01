// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {KPIGroup} from "@vezham/react-pro-v3";
import type {KPIGroupProps} from "@vezham/react-pro-v3/kpi-group";
import {KPI} from "@vezham/react-pro-v3/kpi";

export function WithFromSuffix(props: Partial<KPIGroupProps>) {
  return (
    <div className="w-full max-w-[900px] min-w-fit">
      {/* Stacks on narrow screens; the separators turn horizontal to match. */}
      <KPIGroup {...props} className="max-sm:flex-col">
        <KPI>
          <KPI.Header>
            <KPI.Title>Total Subscribers</KPI.Title>
          </KPI.Header>
          <KPI.Content>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <KPI.Value maximumFractionDigits={0} value={71897} />
              <span className="text-muted text-sm">from 70,946</span>
            </div>
            <KPI.Trend trend="up">12%</KPI.Trend>
          </KPI.Content>
        </KPI>
        <KPIGroup.Separator className="max-sm:mx-4 max-sm:my-0 max-sm:h-px max-sm:w-auto" />
        <KPI>
          <KPI.Header>
            <KPI.Title>Avg. Open Rate</KPI.Title>
          </KPI.Header>
          <KPI.Content>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <KPI.Value maximumFractionDigits={2} style="percent" value={0.5816} />
              <span className="text-muted text-sm">from 56.14%</span>
            </div>
            <KPI.Trend trend="up">2.02%</KPI.Trend>
          </KPI.Content>
        </KPI>
        <KPIGroup.Separator className="max-sm:mx-4 max-sm:my-0 max-sm:h-px max-sm:w-auto" />
        <KPI>
          <KPI.Header>
            <KPI.Title>Avg. Click Rate</KPI.Title>
          </KPI.Header>
          <KPI.Content>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <KPI.Value maximumFractionDigits={2} style="percent" value={0.2457} />
              <span className="text-muted text-sm">from 28.62%</span>
            </div>
            <KPI.Trend trend="down">4.05%</KPI.Trend>
          </KPI.Content>
        </KPI>
      </KPIGroup>
    </div>
  );
}
