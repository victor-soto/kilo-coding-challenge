import axios from 'axios'

import type { AxiosInstance } from 'axios'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': import.meta.env.VITE_AWS_API_KEY,
      },
    })
  }

  get instance() {
    return this.client
  }
}

export const apiClient = new ApiClient()
