const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '车位信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'车位信息',
							url:'/index/cheweixinxiList'
						},
					]
				},
				{
					name: '客服聊天',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'客服聊天',
							url:'chat'
						},
					]
				},
				{
					name: '公告信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'公告信息',
							url:'/index/newsList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "基于SpringBoot的德百商城停车场管理系统"
        } 
    }
}
export default config
