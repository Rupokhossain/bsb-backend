import { ServiceCategory } from "../../../generated/client/enums";

export interface IServiceCreateInput {
  slug?: string;
  title: string;
  tagline: string;
  category: ServiceCategory | string;
  customCategory?: string;
  shortDesc: string;
  mainHeadline?: string;
  introParagraph?: string;
  subHeadline?: string;
  subParagraph1?: string;
  subParagraph2?: string;
  image: string;
  features: string[];
  projectIds?: string[];
  isPublished?: boolean;
  order?: number;
}

export interface IServiceUpdateInput extends Partial<IServiceCreateInput> {}
