export interface DFetchOptions {
  verb: 'get' | 'post' | 'put' | 'delete' | 'patch';
  path: string;
  data?: any;
  params?: any;
  headers?: Record<string, string>;
}