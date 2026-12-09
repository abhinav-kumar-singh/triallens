import { addDays, parseISO } from "date-fns";
export type FindingType =
  "scheduling-conflict" | "assessment-gap" | "version-uncertainty";
export type ReviewStatus = "open" | "reviewed";
export interface VisitDef {
  id: string;
  name: string;
  targetDay: number;
  windowBefore: number;
  windowAfter: number;
  assessments: string[];
}
export interface Protocol {
  id: string;
  label: string;
  publishedAt: string;
  visits: VisitDef[];
}
export interface Site {
  id: string;
  name: string;
  participants: number;
  v2Effective: string;
}
export interface Participant {
  id: string;
  siteId: string;
  enrollmentDate: string;
}
export interface Visit {
  id: string;
  participantId: string;
  visitId: string;
  day: number;
  actualDate: string;
  completed: string[];
}
export interface Finding {
  id: string;
  participantId: string;
  visitId: string;
  type: FindingType;
  message: string;
  status: ReviewStatus;
  protocol: string;
}
export const assessments = {
  ecg: "12-lead ECG",
  pe: "Physical examination",
  labs: "Safety labs",
  vitals: "Vital signs",
};
export const protocols: Protocol[] = [
  {
    id: "v1",
    label: "V1.0",
    publishedAt: "2026-01-15",
    visits: [
      {
        id: "v1",
        name: "Screening",
        targetDay: 0,
        windowBefore: 0,
        windowAfter: 0,
        assessments: ["labs", "vitals"],
      },
      {
        id: "v2",
        name: "Day 14",
        targetDay: 14,
        windowBefore: 3,
        windowAfter: 3,
        assessments: ["vitals"],
      },
      {
        id: "v3",
        name: "Day 28",
        targetDay: 28,
        windowBefore: 7,
        windowAfter: 7,
        assessments: ["vitals"],
      },
      {
        id: "v4",
        name: "Day 56",
        targetDay: 56,
        windowBefore: 7,
        windowAfter: 7,
        assessments: ["vitals", "pe"],
      },
      {
        id: "v5",
        name: "Follow-up",
        targetDay: 84,
        windowBefore: 7,
        windowAfter: 7,
        assessments: ["labs", "vitals"],
      },
    ],
  },
  {
    id: "v2",
    label: "V2.0",
    publishedAt: "2026-11-01",
    visits: [
      {
        id: "v1",
        name: "Screening",
        targetDay: 0,
        windowBefore: 0,
        windowAfter: 0,
        assessments: ["labs", "vitals"],
      },
      {
        id: "v2",
        name: "Day 14",
        targetDay: 14,
        windowBefore: 3,
        windowAfter: 3,
        assessments: ["vitals"],
      },
      {
        id: "v3",
        name: "Day 28",
        targetDay: 28,
        windowBefore: 3,
        windowAfter: 3,
        assessments: ["vitals", "ecg"],
      },
      {
        id: "v4",
        name: "Day 56",
        targetDay: 56,
        windowBefore: 7,
        windowAfter: 7,
        assessments: ["vitals"],
      },
      {
        id: "v5",
        name: "Follow-up",
        targetDay: 84,
        windowBefore: 7,
        windowAfter: 7,
        assessments: ["labs", "vitals"],
      },
    ],
  },
];
export const sites: Site[] = [
  {
    id: "bos",
    name: "Boston Research Center",
    participants: 18,
    v2Effective: "2026-12-01",
  },
  {
    id: "chi",
    name: "Chicago Clinical Institute",
    participants: 16,
    v2Effective: "2026-12-15",
  },
  {
    id: "sea",
    name: "Seattle Medical Group",
    participants: 14,
    v2Effective: "2026-12-22",
  },
];
let participantCounter = 0;
export const participants: Participant[] = sites.flatMap((s) =>
  Array.from({ length: s.participants }, (_, i) => {
    const number = ++participantCounter;
    return {
      id: `SUB-${String(number).padStart(3, "0")}`,
      siteId: s.id,
      enrollmentDate: `2026-11-${String(3 + (i % 10)).padStart(2, "0")}`,
    };
  }),
);
export const visits: Visit[] = participants.flatMap((p, i) => [
  {
    id: `${p.id}-v3`,
    participantId: p.id,
    visitId: "v3",
    day: i % 3 === 0 ? 34 : i % 3 === 1 ? 25 : 28,
    actualDate: addDays(
      parseISO(p.enrollmentDate),
      i % 3 === 0 ? 34 : i % 3 === 1 ? 25 : 28,
    ).toISOString(),
    completed: i % 4 === 0 ? ["vitals"] : ["vitals", "ecg"],
  },
  {
    id: `${p.id}-v4`,
    participantId: p.id,
    visitId: "v4",
    day: 56,
    actualDate: addDays(parseISO(p.enrollmentDate), 56).toISOString(),
    completed: i % 5 === 0 ? ["vitals"] : ["vitals", "pe"],
  },
]);
export function applicableProtocol(site: Site, date: string): Protocol {
  return date >= site.v2Effective ? protocols[1] : protocols[0];
}
export function visitWindow(v: VisitDef, day: number) {
  return {
    within:
      day >= v.targetDay - v.windowBefore && day <= v.targetDay + v.windowAfter,
    range: `Day ${v.targetDay - v.windowBefore}–${v.targetDay + v.windowAfter}`,
  };
}
export function diffProtocols(oldP: Protocol, newP: Protocol) {
  return newP.visits.flatMap((n) => {
    const o = oldP.visits.find((x) => x.id === n.id)!;
    const changes = [] as {
      id: string;
      visit: string;
      kind: string;
      before: string;
      after: string;
    }[];
    if (o.windowBefore !== n.windowBefore || o.windowAfter !== n.windowAfter)
      changes.push({
        id: `window-${n.id}`,
        visit: n.name,
        kind: "Window",
        before: `±${o.windowBefore} days`,
        after: `±${n.windowBefore} days`,
      });
    for (const a of n.assessments.filter((a) => !o.assessments.includes(a)))
      changes.push({
        id: `add-${n.id}-${a}`,
        visit: n.name,
        kind: "Assessment added",
        before: "Not required",
        after: assessments[a as keyof typeof assessments],
      });
    for (const a of o.assessments.filter((a) => !n.assessments.includes(a)))
      changes.push({
        id: `remove-${n.id}-${a}`,
        visit: n.name,
        kind: "Assessment removed",
        before: assessments[a as keyof typeof assessments],
        after: "Not required",
      });
    return changes;
  });
}
export function findingsFor(p: Participant) {
  const site = sites.find((s) => s.id === p.siteId)!;
  return visits
    .filter((v) => v.participantId === p.id)
    .flatMap((v) => {
      const protocol = applicableProtocol(site, v.actualDate.slice(0, 10));
      const def = protocol.visits.find((d) => d.id === v.visitId)!;
      const out: Finding[] = [];
      if (!visitWindow(def, v.day).within)
        out.push({
          id: `${v.id}-window`,
          participantId: p.id,
          visitId: v.id,
          type: "scheduling-conflict",
          message: `Day ${v.day} falls outside ${visitWindow(def, v.day).range}`,
          status: "open",
          protocol: protocol.label,
        });
      for (const a of def.assessments.filter((a) => !v.completed.includes(a)))
        out.push({
          id: `${v.id}-${a}`,
          participantId: p.id,
          visitId: v.id,
          type: "assessment-gap",
          message: `${assessments[a as keyof typeof assessments]} is required but not recorded`,
          status: "open",
          protocol: protocol.label,
        });
      return out;
    });
}
export const allFindings = () => participants.flatMap(findingsFor);
