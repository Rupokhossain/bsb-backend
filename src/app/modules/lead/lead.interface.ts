import { LeadStatus } from "../../../generated/client/enums";

export interface ILeadCreateInput {
  name: string;
  phone: string;
  email?: string;
  projectType?: string;
  location?: string;
  budget?: string;
  message?: string;
}

export interface ILeadUpdateInput {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  location?: string;
  budget?: string;
  message?: string;
  status?: LeadStatus;
  internalNotes?: string;
}
