import request from '@/utils/http'

export function fetchRepairList(params?: any) {
  return request.get({ url: '/api/maintenance/repairs', params })
}

export function fetchInventoryList(params?: any) {
  return request.get({ url: '/api/maintenance/inventories', params })
}

export function fetchScrapList(params?: any) {
  return request.get({ url: '/api/maintenance/scraps', params })
}
