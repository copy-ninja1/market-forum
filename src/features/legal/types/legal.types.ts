export type PolicyCalloutTone = "info" | "warning";

export type PolicyBlock =
  | {
      readonly type: "paragraph";
      readonly text: string;
    }
  | {
      readonly type: "list";
      readonly items: readonly string[];
      readonly ordered?: boolean;
    }
  | {
      readonly type: "callout";
      readonly tone: PolicyCalloutTone;
      readonly title: string;
      readonly text: string;
    };

export interface PolicySection {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly PolicyBlock[];
}

export interface PolicyDocumentContent {
  readonly route: string;
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly effectiveDate: string;
  readonly lastUpdated: string;
  readonly version: string;
  readonly sections: readonly PolicySection[];
}
