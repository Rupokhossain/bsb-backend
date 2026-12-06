export interface IProjectCreateInput {
  slug?: string;
  title: string;
  category: string;
  location: string;
  image: string;
  gallery?: string[];
  year?: string;
  client?: string;
  area?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  order?: number;
}

export interface IProjectUpdateInput extends Partial<IProjectCreateInput> {}
