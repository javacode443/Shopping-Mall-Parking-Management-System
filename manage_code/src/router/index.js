	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import chelianglichang from '@/views/chelianglichang/list'
	import cheweixinxi from '@/views/cheweixinxi/list'
	import cheweileixing from '@/views/cheweileixing/list'
	import yonghu from '@/views/yonghu/list'
	import chat from '@/views/chat/list'
	import cheweiyuyue from '@/views/cheweiyuyue/list'
	import config from '@/views/config/list'
	import cheliangruchang from '@/views/cheliangruchang/list'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/news',
			name: '公告信息',
			component: news
		}
		,{
			path: '/chelianglichang',
			name: '车辆离场',
			component: chelianglichang
		}
		,{
			path: '/cheweixinxi',
			name: '车位信息',
			component: cheweixinxi
		}
		,{
			path: '/cheweileixing',
			name: '车位类型',
			component: cheweileixing
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/chat',
			name: '客服聊天',
			component: chat
		}
		,{
			path: '/cheweiyuyue',
			name: '车位预约',
			component: cheweiyuyue
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/cheliangruchang',
			name: '车辆入场',
			component: cheliangruchang
		}
		]
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
