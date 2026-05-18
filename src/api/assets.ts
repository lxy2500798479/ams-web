import request from '@/utils/http'

export function fetchAssetList(params?: any) {
  return request.get({ url: '/api/assets/assets', params })
}

export function fetchAssetDetail(id: string) {
  return request.get({ url: `/api/assets/assets/${id}` })
}
