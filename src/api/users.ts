import request from '@/utils/request'
import type {PageResult} from './types'

export function getUsers(params: { page: number; pageSize: number }) {
  return request<PageResult<any>>({
    url: '/api/users',
    method: 'get',
    params,
  })
}
