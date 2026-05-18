import { AppRouteRecord } from '@/types/router'

export const amsRoutes: AppRouteRecord = {
  name: 'AMS',
  path: '/ams',
  component: '/index/index',
  meta: {
    title: 'menus.ams.title',
    icon: 'ri:computer-line',
    roles: ['R_SUPER', 'R_ADMIN']
  },
  children: [
    {
      path: 'asset-list',
      name: 'AssetList',
      component: '/ams/asset-list',
      meta: {
        title: 'menus.ams.assetList',
        icon: 'ri:hard-drive-2-line',
        keepAlive: true
      }
    },
    {
      path: 'procurement',
      name: 'Procurement',
      component: '/ams/procurement',
      meta: {
        title: 'menus.ams.procurement',
        icon: 'ri:shopping-cart-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN', 'R_PROCUREMENT']
      }
    },
    {
      path: 'warehousing',
      name: 'Warehousing',
      component: '/ams/warehousing',
      meta: {
        title: 'menus.ams.warehousing',
        icon: 'ri:inbox-archive-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN', 'R_WAREHOUSE']
      }
    },
    {
      path: 'operations',
      name: 'Operations',
      component: '/ams/operations',
      meta: {
        title: 'menus.ams.operations',
        icon: 'ri:exchange-funds-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN', 'R_OPS']
      }
    },
    {
      path: 'repairs',
      name: 'Repairs',
      component: '/ams/repairs',
      meta: {
        title: 'menus.ams.repairs',
        icon: 'ri:tools-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN', 'R_MAINTENANCE']
      }
    },
    {
      path: 'inventory',
      name: 'Inventory',
      component: '/ams/inventory',
      meta: {
        title: 'menus.ams.inventory',
        icon: 'ri:clipboard-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN']
      }
    },
    {
      path: 'scrap',
      name: 'Scrap',
      component: '/ams/scrap',
      meta: {
        title: 'menus.ams.scrap',
        icon: 'ri:delete-bin-line',
        keepAlive: true,
        roles: ['R_SUPER', 'R_ADMIN', 'R_FINANCE']
      }
    }
  ]
}
