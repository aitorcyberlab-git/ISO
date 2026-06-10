import { client } from "./api";

export interface Company {
  id: number;
  user_id: string;
  name: string;
  sector: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  contact_person: string | null;
  audit_type: string | null;
  audit_date: string | null;
  audit_status: string | null;
  notes: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface CompanyCreateData {
  name: string;
  sector?: string;
  address?: string;
  phone?: string;
  email?: string;
  contact_person?: string;
  audit_type?: string;
  audit_date?: string;
  audit_status?: string;
  notes?: string;
}

export interface CompanyUpdateData {
  name?: string;
  sector?: string;
  address?: string;
  phone?: string;
  email?: string;
  contact_person?: string;
  audit_type?: string;
  audit_date?: string;
  audit_status?: string;
  notes?: string;
}

interface CompanyListResponse {
  items: Company[];
  total: number;
  skip: number;
  limit: number;
}

/**
 * Remove empty string / null / undefined fields so the backend receives only
 * meaningful values.
 */
function cleanPayload<T extends Record<string, unknown>>(data: T): Partial<T> {
  const cleaned: Record<string, unknown> = {};
  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (typeof value === "string" && value.trim() === "") return;
    cleaned[key] = value;
  });
  return cleaned as Partial<T>;
}

/**
 * The Atoms SDK `client.entities` is a Proxy that dynamically creates entity
 * accessors. The SDK methods have these signatures (from source):
 *
 *   query(params)    -> axios response { data: { items, total, skip, limit } }
 *   create({ data }) -> axios response { data: Company }
 *   update({ id, data }) -> axios response { data: Company }
 *   delete({ id })   -> axios response
 *   get({ id })      -> axios response { data: Company }
 *
 * The token is automatically read from localStorage and sent as Bearer header.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getEntities(): any {
  // client.entities is a Proxy — accessing .companies returns the entity helper
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (client as any).entities.companies;
}

export async function fetchCompanies(params?: {
  skip?: number;
  limit?: number;
  query?: Record<string, unknown>;
  sort?: string;
}): Promise<CompanyListResponse> {
  const entity = getEntities();
  const queryParams: Record<string, unknown> = {};
  if (params?.skip !== undefined) queryParams.skip = params.skip;
  if (params?.limit !== undefined) queryParams.limit = params.limit;
  if (params?.query) queryParams.query = params.query;
  if (params?.sort) queryParams.sort = params.sort;

  const response = await entity.query(queryParams);
  // SDK returns axios response — actual data is in response.data
  const data = response?.data ?? response;
  return {
    items: data?.items ?? [],
    total: data?.total ?? 0,
    skip: data?.skip ?? 0,
    limit: data?.limit ?? 0,
  };
}

export async function fetchCompany(id: number): Promise<Company> {
  const entity = getEntities();
  const response = await entity.get({ id: String(id) });
  return response?.data ?? response;
}

export async function createCompany(data: CompanyCreateData): Promise<Company> {
  const entity = getEntities();
  const payload = cleanPayload(data);
  // SDK create signature: create({ data: <payload> })
  const response = await entity.create({ data: payload });
  return response?.data ?? response;
}

export async function updateCompany(id: number, data: CompanyUpdateData): Promise<Company> {
  const entity = getEntities();
  const payload = cleanPayload(data);
  // SDK update signature: update({ id, data: <payload> })
  const response = await entity.update({ id: String(id), data: payload });
  return response?.data ?? response;
}

export async function deleteCompany(id: number): Promise<void> {
  const entity = getEntities();
  // SDK delete signature: delete({ id })
  await entity.delete({ id: String(id) });
}