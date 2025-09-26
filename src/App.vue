<template>
  <div id="app">
    <div v-if="$route.path !== '/login'">   <!-- 只要不是 /login 页面就显示导航 -->
      <table id="NAV">
        <tr>
          <td @click="index=2">
            <a href="#/user" :style="{color:setColor(2)}">用户管理</a>
          </td>
          <td>
            <a href="#/dept">部门管理</a>
          </td>
          <td @click="index=4">
            <a href="#/category" :style="{color:setColor(4)}">商品类别</a>
          </td>
          <td @click="index=5">
            <a href="#/brand" :style="{color:setColor(5)}">品牌管理</a>
          </td>
          <td>
            <a href="#/upload">上传测试</a>
          </td>
          <td @click="index=7">
            <a href="#/attrGroup" :style="{color:setColor(7)}">属性分组</a>
          </td>
          <td @click="index=8">
            <a href="#/goodsAttr" :style="{color:setColor(8)}">规格参数</a>
          </td>
          <td @click="index=9">
            <a href="#/saleAttr" :style="{color:setColor(9)}">销售属性</a>
          </td>
          <td @click="index=10">
            <a href="#/goods" :style="{color:(index==10?ON:OFF)}">商品管理</a>
          </td>
          <td @click="index=11">
            <a href="#/publishPage" :style="{color:(index==11?ON:OFF)}">发布商品</a>
          </td>
        </tr>
      </table>
    </div>
    <router-view/>
  </div>
</template>


<script>
export default {
  name: 'App',
  data(){
	return {
		index:1,
		ON:'yellow',
		OFF:'#CCC'
	}
  },
  methods:{
	setColor( i ){
		return (i==this.index)?"yellow":"#CCC";
	}  
  },  
  computed:{
	computedColor(){
		var i = 1;
		return (i==this.index)?"yellow":"#CCC";
	}  
  }
}
</script>

<style>
body{ margin:0px; }
#app { color: #2c3e50; }
#NAV {
	border-collapse:collapse;
	border:1px solid #666;
	width:100%;
}
#NAV td{
	border:1px solid #666; height:35px;
	background:#222; width:80px;
	text-align:center;
}
td a:visited{ color:#DDD; }
td a:link{ color:yellow; }
td a:hover{ color:white; }
</style>









