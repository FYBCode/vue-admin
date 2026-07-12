import request from '@/utils/request'
import type { ApiResult } from './types'

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  userInfo?: {
    id: number
    username: string
    nickname?: string
  }
}

// export function loginApi(data: LoginParams) : Promise<AxiosResponse<ApiResult<LoginResult>>> {
//   return request.post<ApiResult<LoginResult>>('/login', data)
// }

export function loginApi(data: LoginParams): Promise<ApiResult<LoginResult>> {
  return request.post('/api/auth/login', data)
}
