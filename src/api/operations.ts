import request from '@/utils/http'

export function fetchAllocationList(params?: any) {
  return request.get({ url: '/api/operations/allocations', params })
}

export function fetchOperationList(params?: any) {
  return request.get({ url: '/api/operations/operations', params })
}

export function fetchTransferList(params?: any) {
  return request.get({ url: '/api/operations/transfers', params })
}
