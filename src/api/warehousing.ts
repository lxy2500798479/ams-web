import request from '@/utils/http'

export function fetchDeliveryList(params?: any) {
  return request.get({ url: '/api/warehousing/deliveries', params })
}

export function fetchStockInList(params?: any) {
  return request.get({ url: '/api/warehousing/stock-ins', params })
}
