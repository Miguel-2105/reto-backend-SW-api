import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { DFetchOptions } from "./models/DFetchOptions";
import { TIMEOUT } from "./constants";

export class DFetcher {
  private axinstance: AxiosInstance;

  constructor(baseURL: string) {
    this.axinstance = axios.create({
      baseURL,
      timeout: TIMEOUT,
    });
  }

  async dFetch<T = any>(options: DFetchOptions): Promise<AxiosResponse<T> | undefined> {
    try {
      const config: AxiosRequestConfig = {
        method: options.verb,
        url: options.path,
        params: options.params,
        headers: options.headers,
        data: options.data,
      };
      return await this.axinstance.request<T>(config);
    } catch (error: any) {
      console.log(error.response);
      return undefined;
    }
  }
}