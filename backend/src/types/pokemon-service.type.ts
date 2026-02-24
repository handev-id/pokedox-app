export interface ListParams {
  limit: number;
  offset: number;
  search?: string;
}

export type Filter = { name?: { $regex: string; $options: string } };
