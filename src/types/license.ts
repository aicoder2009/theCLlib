export interface License {
  id: string;
  spdxId: string;
  name: string;
  nickname: string;
  text: string;
  summary: string;
  permissions: string[];
  conditions: string[];
  limitations: string[];
  category: string;
  url: string;
  osiApproved: boolean;
  fsfApproved: boolean;
}
