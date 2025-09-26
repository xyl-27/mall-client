<template>
  <div>
	<!-- 【D01:START】这是页签栏 -->
	<el-tabs type="border-card">
	  <el-tab-pane>
		<span slot="label"><i class="el-icon-date"></i>分类列表</span>		
	  </el-tab-pane>
	  <el-tab-pane label="添加分类">添加分类</el-tab-pane>
	</el-tabs>
    <!-- 【D01:END】 -->
  
	<el-row :gutter="24">	  
	<el-col :span="6">
		<!-- 【D02:START】左边的卡片 -->		
		<el-card class="box-card">
			<div slot="header" class="clearfix">
				<span>请选择分类</span>
				<el-button style="float: right; padding: 3px 0" type="text">
				添加一级类别
				</el-button>
			</div>	  

		<!-- 树形菜单区域 [START]-->
			<el-tree
				:data="categoryList"
				show-checkbox
				node-key="id"
				default-expand-all
				@node-click="handleNodeClick"
				:expand-on-click-node="false">
				<span class="custom-tree-node" slot-scope="{ node, data }">
					<span>{{ data.categoryName }}</span>
					<span>
					
					<el-button
						type="text"
						size="small"
						v-if="data.level<3"
						@click.stop
						@click="()=>append(data)">
						添加
					</el-button>
					
					<!--
						<el-button
							type="text"
							size="small"
							@click="()=>edit( data )">
							编辑
						</el-button>
					-->					  
					
					<el-button
						type="text"
						size="small"
						v-if="data.hasSub==false"
						@click.stop
						@click="()=>associate(node, data)">
						设置关联
					</el-button>
					
					<el-button
						type="text"
						size="small"
						v-if="data.hasSub==false"
						@click.stop
						@click="()=>remove(node, data)">
						删除
					</el-button>
					</span>
				</span>
			</el-tree>		  
		</el-card>  
		
		<!-- 【D02:END】 -->
	</el-col>
	  
	  <el-col :span="18">
	  
		<el-card class="box-card" v-show="opType=='edit' || opType=='add'">		
			<!-- 【D03:START】【el-form】 -->
			<el-form 				
				:model="categoryForm" :rules="categoryRules" 
				ref="cateFormRef">   

				<div>{{formTitle}}</div>
				
				<el-form-item label="类别名称" prop="categoryName" 
					style="margin-top:5px;">
					<el-input v-model="categoryForm.categoryName"></el-input> 
				</el-form-item>

				<el-form-item label="父节点ID" prop="parentId" 
					style="margin-top:5px;">
					<el-input v-model="categoryForm.parentId" readonly></el-input>
					<input type="hidden" :value="categoryForm.pIds" />
				</el-form-item>

				<el-form-item label="显示状态" prop="showStatus" 
					style="margin-top:5px;">
					<el-switch
                        v-model="categoryForm.showStatus"
                        active-color="green"
                        inactive-color="#CCC"
                        active-text="显示"
                        inactive-text="隐藏" />
                    </el-switch>
				</el-form-item>

				<el-form-item label="排序号" prop="sort" 
					style="margin-top:5px;">
					<el-input v-model="categoryForm.sort"></el-input> 
				</el-form-item>
				<!-- [添加其它同类项] -->
				<span>
					<el-button id="confirm" type="primary" 					
						@click="saveCategory">{{btnText}}</el-button>
				</span>			
			</el-form>
			<!-- 【D03:END】 -->
		</el-card>
		
		<el-card class="box-card" v-show="opType=='brandList'">
			<!-- 【D04:START】【品牌搜索】 -->
			<div style="line-height:22px;font-size:18px;">
				<label>当前分类:</label>
				<label id="topic">
					{{curSelect.categoryName}}
					( {{curSelect.categoryId}} )
				</label>
			</div>
			<div style="margin-top:10px">			
				<el-form :inline="true" 
					:model="searchForm" class="demo-form-inline">
					<el-form-item label="品牌ID:">
						<el-input placeholder="请输入品牌ID" 
						v-model="searchForm.id" 
						clearableclear="doSearch"></el-input>
					</el-form-item>					   
					<el-form-item label="品牌名称:">				
						<el-input placeholder="请输入品牌名称" 
						v-model="searchForm.brandName" 
						clearableclear="doSearch">
						<el-button slot="append"
							@click="doSearch">点击搜索</el-button>
						</el-input>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" 
							@click="submitSelection">
							提交关联</el-button>
					</el-form-item>
				</el-form>
				
			</div>
			<!-- 【D04:END】【品牌搜索】 -->
			<!-- 【D04:START】【el-table】 -->
			<el-table
				ref="brandTable"
				:data="brandList" height="410"
				:show-checkbox="true" style="width: 100%"
				:row-key="row=>row.id"
				@selection-change="handleSelectChange">
				<el-table-column type="selection"
				prop="isAssociate"
				:reserve-selection="true"
				width="55">
				</el-table-column>	
				<el-table-column
				prop="id"
				label="编号"
				width="80">
				</el-table-column>
				<el-table-column
				prop="brandName"
				label="品牌名称"
				width="120">
				</el-table-column>
				<el-table-column	
					prop="logoUrl" label="logo" width="125">
					<template slot-scope="scope">
						<el-popover placement="top-start" title="" trigger="hover">
						<img :src="scope.row.logoUrl" alt="" height="120" />
						<img slot="reference" :src="scope.row.logoUrl" 
							style="width:100px; height:45px">
						</el-popover>
					</template>
				</el-table-column>
				<el-table-column
				prop="createDate"
				label="创建日期"
				width="180">
				</el-table-column>
			</el-table>
			<!-- 【D04:END】 -->
			
			<!-- {3}这是分页条 -->
			<!-- 【D05:START】 -->
			<el-pagination
				background
				layout="prev, pager, next"
				:total="totalCount"
				:current-page="curPage"
				@current-change="reloadPage"
				style="margin-top:10px;" >
			</el-pagination>
			<!-- 【D05:END】 -->
		</el-card>

	  </el-col>
	</el-row>

  </div>
</template>

<script>
/**/
import {
 	getCategoryList, associateBrand,
 	addCategory, updateCategory,
 	deleteCategory
} from '@/api/pms_category.js'

import { listByCategory } from '@/api/pms_brand.js'
import { pickForm } from '@/utils/common.js'

function formatDate( date ){
	if( date ){
		date = date.replace(/T/g, " ");
		date = date.replace(/(\..+)/g, "");
		return date;
	}
	return "";
}

export default {
  name: 'Category',
  data () { 
	/* [DATA_START] */
	return {
		//1.类别列表与分页数据。
		curPage:1,
		pageSize:10,
		totalCount:0,
		searchForm:{
			id:'',
			categoryId:'',
			brandName:''
		},

		//2.类别树形清单
		categoryList: [],    /* 类别列表 */
		brandList: [],       /* 品牌列表 */
		curSelect:{},
		defaultProps:{
			children: 'children',
			label: 'categoryName'
		},

		//3.类别表单
		categoryForm: {
			id:'',
			categoryName: '',
			parentId: '',
			pIds:'',
			showStatus: '',
			sort: '',
		},

		//4.其它杂项
		selectItems:[],
		showForm:false,
		showBrand:false,
		categoryRules:{},
		opType:'',
		formTitle:'',
		btnText:'',
	}
	/* [DATA_END] */
  },

  methods:{
	//1.类别节点单击
	handleNodeClick(row, node, component) {
		this.opType = 'edit';
		this.btnText = '保存修改';
		this.formTitle = '编辑类别';
		this.categoryForm = row;
		let flag = (row.showStatus === 1) ? true : false;
		this.categoryForm.showStatus = flag;
	},
	//2.新增子类别
	append(data) {
		let cName = data.categoryName;
		this.opType = 'add';
		this.btnText = '确认新增';
		this.formTitle = '添加类别 (位于【' + cName + '】之下)';
		let initForm = {
			parentId: data.id,
			showStatus: false
		};
		this.categoryForm = initForm;
	},

	//3.编辑
	edit( data ){
		
	},
	//4.移除
	remove( node, data ){
		this.$confirm(`确定要删除【${data.categoryName}】类别吗？`, '提示', {
		  confirmButtonText: '确定',
		  cancelButtonText: '取消',
		  type: 'warning'
		}).then(() => {
		  deleteCategory(data.id)
		  .then(resp => {
			// 根据后端返回的结构判断成功
			if (resp.code === 200 || resp.success || resp.status === 200) {
			  this.$message.success(`删除【${data.categoryName}】类别成功`);
			  // 重新加载类别列表
			  this.loadCategoryTree();
			}
		  })
		  .catch(error => {
			console.error("删除类别失败:", error);
			// 优先检查error.response.data中的cause字段，这是后端返回的具体错误原因
			let message = '未知错误';
			if (error.response && error.response.data) {
			  // 处理后端返回的错误信息格式 {result: failed, cause: xxx, status: 500}
			  if (error.response.data.cause) {
				message = error.response.data.cause;
			  } else if (error.response.data.message) {
				message = error.response.data.message;
			  } else {
				message = JSON.stringify(error.response.data);
			  }
			} else if (error.message) {
			  message = error.message;
			}
			this.$message.error("删除类别失败: " + message);
		  });
		}).catch(() => {
		  this.$message.info('已取消删除操作');
		});
	},
	//5.重加载页
	reloadPage( page ){
		let categoryId = this.curSelect.categoryId;
		this.queryList(categoryId, page);
	},

	//6.handleSelectChange 改动选择框时，触发这个方法
	handleSelectChange( items ) {
        console.log( items );
		this.selectItems = items;
    },

	/*
	7.关联品牌
	可以通过 data 取到这个对象。
	*/
	associate( node, data ){
		this.opType = "brandList";
		//{2}暂存当前选中的类别id, name.
		this.curSelect = {
			categoryId: data.id,
			categoryName: data.categoryName
		};
		//{3}查询品牌列表。
		this.queryList(data.id, 1);
	},
	
	//7.搜索品牌列表（带关联标记的）
	doSearch(){
		let _categoryId = this.curSelect.categoryId;
		this.queryList( _categoryId, 1 );
	},


	//8.查询列表
	queryList( _categoryId, _page ) {
		this.curPage = _page;
		//1.设置搜索表单的类别ID
		this.searchForm.categoryId = _categoryId;
		let param = pickForm(this.searchForm);
		let BASE = "http://localhost:8090/mall-sys";
		listByCategory( this.curPage, this.pageSize, param )
		.then(
			resp => {
				this.brandList = resp.data;
				this.curSelect.deleteIds = [];
				//2.迭代查询结果，设置图片URL可查看地址
				this.brandList.forEach(
					brand=>{
						let imgName = brand.logoUrl;
						//2.设置图片的显示地址
						brand.logoUrl = `${BASE}/Brand/showImg/${imgName}`;
						brand.createDate = formatDate(brand.createDate);
						this.curSelect.deleteIds.push( brand.id );
					}
				);
				this.totalCount = resp.total;
				this.setTableSelected(this.brandList);
			}
		);
	},

	confirmSelectItems(){
        let SEL_TEMP = [];
        this.brandList.forEach(
            br=>{
                let isCurPage = false;
                for(let i=0; i<this.selectItems.length; i++){
                    let SEL = this.selectItems[i];
                    if( br.id==SEL.id ){                        
                        isCurPage = true; //此选中项是当前页的
                        break;
                    }
                }
                if( isCurPage ){
                    SEL_TEMP.push( br );
                }
            }
        );
        this.selectItems = SEL_TEMP;
    },

	//9.提交选择
	submitSelection() {
		console.log( "【DEBUG】submitSelection" );
		//{1}.重新确定当前页的选中项
		this.confirmSelectItems();

		let _categoryId = this.curSelect.categoryId;
		let _categoryName = this.curSelect.categoryName;
		this.curSelect.brands = [];
		this.selectItems.forEach(
			br => {
				let obj = { id: br.id, brandName: br.brandName };
				this.curSelect.brands.push(obj);
			}
		);
		associateBrand(this.curSelect)
		.then(
			resp => {
				this.$message(`【${_categoryName}】关联品牌成功。`);
				this.queryList(_categoryId, 1);
			}
		);
	},

	//10.【新增|更新】保存类别
	saveCategory(){
		if( this.opType=='add' ){
			this.doAddCategory();
		}else{
			this.doUpdateCategory();
		}
	},
	//11.doAddCategory
	//  新增类别到某个类别之下
	doAddCategory() {
	let status = (this.categoryForm.showStatus === true) ? 1 : 0;
	let cName = this.categoryForm.categoryName;
	this.categoryForm.showStatus = status;
	addCategory( this.categoryForm )
		.then(
			resp => {
				this.$message(`添加【${cName}】类别成功了`);
				//1.重新加载左侧列表
				this.loadCategoryTree();
				//2.清除表单
				this.categoryForm = {};
				//3.操作模式置空
				this.opType = '';
			}
		);
	},
	//12.doUpdateCategory 更新类别
	doUpdateCategory() {
	let status = (this.categoryForm.showStatus === true) ? 1 : 0;
	let cName = this.categoryForm.categoryName;
	this.categoryForm.showStatus = status;
	updateCategory(this.categoryForm)
		.then(
			resp => {
				this.$message(`更新【${cName}】类别成功了`);
				//1.重新加载左侧列表
				this.loadCategoryTree();
				//2.清除表单
				this.categoryForm = {};
				//3.操作模式置空
				this.opType = '';
			}
		);
	},	
	//13.setTabelSelected
	// 设置表格选中
	setTableSelected( brandList ) {
		this.$nextTick(
			()=>{
				brandList.forEach(
					brand=>{
						let table = this.$refs.brandTable;
						let status = false;
						if( brand.isAssociate==1 ) status = true;
						table.toggleRowSelection(brand, status);
					}
				); //FOR-EACH
			} //LAMBDA
		);
	},


	//14.loadCategoryTree  加载类别树形列表
	loadCategoryTree(){
		getCategoryList()
		.then(
			resp=>{
				this.categoryList = resp.data;
			}
		);
	}
	
  },

  //15.生命周期方法【创建vue实例后执行】
  created(){
	this.loadCategoryTree();
  }
}
</script>

<style scoped>
span.el-tree-node__label{ font-size:17px; }
button span{
	font-size:16px;
	color:orange;
}
#confirm span{ color:white; }
#topic{
	margin-right:25px;
	font-weight:bold
}

/* 隐藏树形菜单的复选框 - 增强版 */
.el-tree-node__content .el-checkbox,
.el-tree-node__content .el-checkbox__input,
.el-tree-node__content .el-checkbox__inner {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
  opacity: 0 !important;
}

/* 隐藏表格的复选框列 - 增强版 */
.el-table-column--selection,
.el-table__fixed .el-table-column--selection,
.el-table__fixed-right .el-table-column--selection,
.el-table__fixed-header-wrapper .el-table-column--selection,
.el-table__fixed-footer-wrapper .el-table-column--selection {
  display: none !important;
  width: 0 !important;
}

/* 隐藏表格行中的复选框 */
.el-table__row .el-checkbox,
.el-table__row .el-checkbox__input,
.el-table__row .el-checkbox__inner {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
  opacity: 0 !important;
}

/* 调整表格布局，确保内容不被隐藏 */
.el-table {
  width: 100% !important;
}

/* 确保树形节点内容占据完整宽度 */
.el-tree-node__content {
  padding-left: 0 !important;
}
</style>
