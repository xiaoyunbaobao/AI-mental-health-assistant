import { createRouter, createWebHistory } from 'vue-router';
import BackendLayout from '@/components/BackendLayout.vue'
// 路由配置
const backendRoutes = [
  {
    path: '/back',
    component: BackendLayout,
    children: [
      {
        path: 'dashboard',
        component: () => import('@/views/DashBoard.vue'),
        meta: {
          title: '数据分析',
          icon: 'TrendCharts'
        }
      },
      {
        path: 'knowledge',
        component: () => import('@/views/Knowledge.vue'),
        meta: {
          title: '知识文档',
          icon: 'Reading'
        }
      },
      {
        path: 'consultations',
        component: () => import('@/views/Consultations.vue'),
        meta: {
          title: '咨询记录',
          icon: 'ChatLineRound'
        }
      },
      {
        path: 'emotional',
        component: () => import('@/views/Emotional.vue'),
        meta: {
          title: '情绪日志',
          icon: 'Calendar'
        }
      },

    ]
  }
]


const router = createRouter({
  history: createWebHistory(),
  routes: backendRoutes
})

export default router