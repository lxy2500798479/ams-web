import request from '@/utils/http'

export function fetchSupplierList(params?: any) {
  return request.get({ url: '/api/procurement/suppliers', params })
}

export function fetchContractList(params?: any) {
  return request.get({ url: '/api/procurement/contracts', params })
}
