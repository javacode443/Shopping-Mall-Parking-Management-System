import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'
import login from '../views/pages/login.vue'
import newsList from '@/views/pages/news/list'
import yonghuList from '@/views/pages/yonghu/list'
import yonghuDetail from '@/views/pages/yonghu/formModel'
import yonghuAdd from '@/views/pages/yonghu/formAdd'
import yonghuRegister from '@/views/pages/yonghu/register'
import yonghuCenter from '@/views/pages/yonghu/center'
import cheweileixingList from '@/views/pages/cheweileixing/list'
import cheweileixingDetail from '@/views/pages/cheweileixing/formModel'
import cheweileixingAdd from '@/views/pages/cheweileixing/formAdd'
import cheweixinxiList from '@/views/pages/cheweixinxi/list'
import cheweixinxiDetail from '@/views/pages/cheweixinxi/formModel'
import cheweixinxiAdd from '@/views/pages/cheweixinxi/formAdd'
import cheweiyuyueList from '@/views/pages/cheweiyuyue/list'
import cheweiyuyueDetail from '@/views/pages/cheweiyuyue/formModel'
import cheweiyuyueAdd from '@/views/pages/cheweiyuyue/formAdd'
import cheliangruchangList from '@/views/pages/cheliangruchang/list'
import cheliangruchangDetail from '@/views/pages/cheliangruchang/formModel'
import cheliangruchangAdd from '@/views/pages/cheliangruchang/formAdd'
import chelianglichangList from '@/views/pages/chelianglichang/list'
import chelianglichangDetail from '@/views/pages/chelianglichang/formModel'
import chelianglichangAdd from '@/views/pages/chelianglichang/formAdd'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'newsList',
			component: newsList
		}
		, {
			path: 'yonghuList',
			component: yonghuList
		}, {
			path: 'yonghuDetail',
			component: yonghuDetail
		}, {
			path: 'yonghuAdd',
			component: yonghuAdd
		}
		, {
			path: 'yonghuCenter',
			component: yonghuCenter
		}
		, {
			path: 'cheweileixingList',
			component: cheweileixingList
		}, {
			path: 'cheweileixingDetail',
			component: cheweileixingDetail
		}, {
			path: 'cheweileixingAdd',
			component: cheweileixingAdd
		}
		, {
			path: 'cheweixinxiList',
			component: cheweixinxiList
		}, {
			path: 'cheweixinxiDetail',
			component: cheweixinxiDetail
		}, {
			path: 'cheweixinxiAdd',
			component: cheweixinxiAdd
		}
		, {
			path: 'cheweiyuyueList',
			component: cheweiyuyueList
		}, {
			path: 'cheweiyuyueDetail',
			component: cheweiyuyueDetail
		}, {
			path: 'cheweiyuyueAdd',
			component: cheweiyuyueAdd
		}
		, {
			path: 'cheliangruchangList',
			component: cheliangruchangList
		}, {
			path: 'cheliangruchangDetail',
			component: cheliangruchangDetail
		}, {
			path: 'cheliangruchangAdd',
			component: cheliangruchangAdd
		}
		, {
			path: 'chelianglichangList',
			component: chelianglichangList
		}, {
			path: 'chelianglichangDetail',
			component: chelianglichangDetail
		}, {
			path: 'chelianglichangAdd',
			component: chelianglichangAdd
		}
		]
	},
	{
		path: '/login',
		component: login
	}
	,{
		path: '/yonghuRegister',
		component: yonghuRegister
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})

export default router
