"use client";

import type { IOWSAnalyticsEvent } from "@1shotapi/ows-types";
import { BarChart3Icon } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { HighlightedJsonBlock } from "./HighlightedJsonBlock";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const MAX_VISIBLE = 50;

export interface IAnalyticsPanelProps {
  events: IOWSAnalyticsEvent[];
  onClear: () => void;
}

function formatEventTime(timestamp: number): string {
  try {
    return new Date(timestamp * 1000).toLocaleTimeString();
  } catch {
    return String(timestamp);
  }
}

/**
 * Live Branding→Host analytics stream (`proxy.analytics.on`).
 * Shows the full rich payload; narrow with the name filter.
 */
export function AnalyticsPanel({ events, onClear }: IAnalyticsPanelProps) {
  const [nameFilter, setNameFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const names = useMemo(() => {
    const set = new Set<string>();
    for (const event of events) {
      set.add(event.name);
    }
    return [...set].sort();
  }, [events]);

  const filtered = useMemo(() => {
    const list =
      nameFilter === "all"
        ? events
        : events.filter((event) => event.name === nameFilter);
    return list.slice(0, MAX_VISIBLE);
  }, [events, nameFilter]);

  return (
    <Card className="shadow-lg shadow-slate-200/50">
      <CardHeader className="gap-3 border-b sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <BarChart3Icon className="text-primary size-6 shrink-0" />
            <CardTitle className="font-heading text-xl">Wallet Analytics</CardTitle>
          </div>
          <CardDescription>
            Product telemetry from the embedded wallet to your host app when
            users create accounts, sign messages or typed data, send
            transactions, issue or present credentials, or grant permissions.
            Each event reports success, user cancel, or failure (with timing and
            error codes). Subscribe with{" "}
            <code className="text-xs">proxy.analytics.on()</code> and forward
            events to your own tools (GA4, Segment, a backend) if you need them
            in production. See{" "}
            <Link
              href="/docs/embedded-wallet/analytics"
              className="text-primary underline underline-offset-2"
            >
              Embedded Wallet: Analytics
            </Link>{" "}
            for the full subscribe → forward → GA4 setup. Filter by name below
            while testing in the playground.
          </CardDescription>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Select value={nameFilter} onValueChange={setNameFilter}>
            <SelectTrigger className="w-[11rem]" size="sm">
              <SelectValue placeholder="Filter name" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All names</SelectItem>
              {names.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={events.length === 0}
            onClick={onClear}
          >
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No events yet. Sign, send, issue/present a credential, or grant a
            permission to see traffic.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {filtered.map((event) => {
              const id = String(event.eventId);
              const open = expandedId === id;
              return (
                <li
                  key={id}
                  className="border-border overflow-hidden rounded-lg border"
                >
                  <button
                    type="button"
                    className="hover:bg-muted/60 flex w-full items-center gap-2 px-3 py-2 text-left text-sm"
                    onClick={() => setExpandedId(open ? null : id)}
                    aria-expanded={open}
                  >
                    <span className="rounded bg-[#e0f2f4] px-1.5 py-0.5 font-mono text-xs font-medium text-[#1d7f8d]">
                      {event.name}
                    </span>
                    <span className="text-muted-foreground truncate text-xs">
                      {String(event.hostDomain)} ·{" "}
                      {formatEventTime(event.timestamp)}
                    </span>
                  </button>
                  {open ? (
                    <HighlightedJsonBlock
                      code={JSON.stringify(event, null, 2)}
                      className="rounded-none border-0 border-t border-slate-800"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
