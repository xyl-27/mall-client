<template>
    <div>
		<!-- 1. 这是面包屑导航条.. -->
		<el-breadcrumb separator-class="el-icon-arrow-right" 
			style="height:30px;margin-top:15px;padding-left:15px;">
		  <el-breadcrumb-item :to="{path:'/'}">首页</el-breadcrumb-item>
		  <el-breadcrumb-item>商品管理</el-breadcrumb-item>
		  <el-breadcrumb-item>品牌列表</el-breadcrumb-item>
		</el-breadcrumb>

        <!-- 2.设置一个卡片组件 -->
        <el-card class="box-card">		
			<!-- 2.1~[搜索栏]【START】 -->
			<el-row :gutter="20">
				<el-col :span="16">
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
							@click="showAddBox();">添加品牌</el-button>
					</el-form-item>
				</el-form>
				</el-col>
			</el-row>
			<!-- 2.1~[搜索栏]【END】 -->			
			
			<el-row :gutter="20">  
				<el-col :span="20">
				<!-- 2.2~品牌表格 -->
				<el-table
					:data="brandList"
					height="410"
					style="width: 100%">
					
					<el-table-column
						prop="id" label="编号" width="80">
					</el-table-column>
					
					<el-table-column
						prop="brandName" label="品牌名称" width="120">
					</el-table-column>
					
					<el-table-column	
						prop="imgUrl" label="logo" width="125">
						<!-- {T1}模板~~图片 -->
						<template slot-scope="scope">
							<el-popover placement="top-start" title="" trigger="hover">
							<img :src="scope.row.imgUrl" alt="" height="120" />
							<img slot="reference" :src="scope.row.imgUrl" 
								style="width:100px; height:45px">
							</el-popover>
						</template>
					</el-table-column>

					<el-table-column
						prop="showStatus" label="显示状态"
						width="80">
					
						<!-- {T2}模板~~开关 -->
						<template slot-scope="scope">
							<el-tooltip :content="'状态值: '+ scope.row.showStatus"
									placement="top">
							<el-switch
								v-model="scope.row.showStatus"
								active-color="#13ce66"
								inactive-color="#ff4949"
								@change="statusChange(scope.row)"
								:active-value="1"
								:inactive-value="0">
							</el-switch>
							</el-tooltip>
						</template>
					
					</el-table-column>

					<el-table-column	
					prop="createDate"
					label="创建日期"
					width="180">
					</el-table-column>
					
					<el-table-column label="操作">		
						<!-- {T3}模板~~BUTTON -->
						<template slot-scope="scope">
							<el-button
							size="mini"
							@click="handleEdit(scope.$index, scope.row)">编辑</el-button>
							<el-button
							size="mini"
							type="danger"
							@click="handleDelete(scope.$index, scope.row)">删除</el-button>
						</template>
					</el-table-column>
				</el-table>
				
				<!-- 2.3~这是分页条 -->
				<el-pagination
					background
					layout="prev, pager, next"
					:total="totalCount"
					:current-page="curPage"
					@current-change="reloadPage"
					style="margin-top:10px;">
				</el-pagination>

				</el-col>
			</el-row>

			<!-- 3~品牌对话框{START} -->
            <el-dialog :title="dialogTitle" :visible.sync="showFormBox" width="60%" 
					:before-close="handleClose" style="padding: 0px 0px;" 
					@close="onClose" >
			<el-form :model="brandForm" ref="brandFormRef" 
					:rules="brandFormRules">
				<el-form-item label="品牌名称" prop="brandName"
							style="margin-top:0px;">
						<el-input v-model="brandForm.brandName"></el-input> 
					</el-form-item>		
					<el-form-item label="品牌logo"
						style="margin-top:5px;">
						<!-- 3. 这里要放一个文件上传组件 -->
						<el-upload
							class="upload-demo" ref="upload"
							action=""
							:on-preview="handlePreview"
							:on-remove="handleRemove"
							:on-success="handleSuccess"
							:before-upload="beforeUpload"
							:auto-upload="false"
							:http-request="httpRequest"
							list-type="picture"
							:file-list="fileList">
								<el-button slot="trigger" size="small" type="primary">
								选取文件
								</el-button>
								<el-button style="margin-left: 10px;" size="small"
									type="success" @click="submitUpload">
									上传到服务器
								</el-button>
							<div slot="tip" class="el-upload_tip">
							只能上传 jpg/png 文件,
							且不超过 500kb
							</div>
							<el-tag>{{tips}}</el-tag>
						</el-upload>
					</el-form-item>
					<el-form-item label="显示状态" prop="showStatus" 
						style="margin-top:5px;">
						<!-- 3. 这里要放一个 el-switch 组件 -->
						<el-switch
						v-model="brandForm.showStatus"
						active-color="#13ce66"
						inactive-color="#ff4949">
						</el-switch>
					</el-form-item>
					<el-form-item label="品牌介绍" prop="brandDesc" 
						style="margin-top:5px;">
						<el-input
							type="textarea"
							:rows="3"
							placeholder="请输入品牌介绍"
							v-model="brandForm.brandDesc">
						</el-input>						
					</el-form-item> 			  
					<!-- [添加其它同类项] -->
				</el-form>	
				<span slot="footer" class="dialog-footer">
					<el-button @click="showFormBox=false">取消</el-button>
					<el-button type="primary" :disabled="disableSave"
						@click="saveBrandData">确定</el-button>
				</span>
			</el-dialog>

		    <!-- 3~品牌对话框{END}   -->

        </el-card>
    </div>
</template>

<script>

import { list, addBrand, updateBrand, uploadFile, deleteBrand} from '@/api/pms_brand.js'
import { pickForm } from '@/utils/common.js'
/*
1.使用时请解开
import { uploadFile } from '@/api/pms_upload.js'

*/

//{1}引入 api 方法进来。
export default {
  name: 'brandlist',
  data(){
     return {
		/* 1.搜索框 */
		searchForm:{
			id:'',
			brandName:''
		},
		
		/*2.对话框*/
		showFormBox:false,
		dialogTitle:'添加品牌',
		opMode:'add',
		brandFormRules:{
			brandName: [
				{ required: true, message: '请输入品牌名称', trigger: 'blur' }
			],
		},

		/*2.2.品牌的表单数据 */
		brandForm:{
			brandName:'',
			logoUrl:'',
			status: false,   //给组件使用的
			info:'',
			showStatus:'',
			brandDesc:'',
		},
		tips:'请上传图片',
		disableSave: true,
		
		/*3.品牌列表*/
		brandList:[],
		curPage:1,
		pageSize:10,
		totalCount:0,
		
		/*4.文件上传*/
		fileList:[],
		imgUrl:'',   //保存文件上传的地址
     }
  },
  methods:{
	//1.获取品牌列表
	getBrandList(searchForm, page) {
		//1.定义基地址
		let BASE = "http://localhost:8090/mall-sys";
		this.curPage = page;
		//2.向后端获取列表
		list(this.curPage, this.pageSize, searchForm)
			.then(resp => {
			//3.获取列表成功，执行以下
			this.brandList = resp.data;
			//4.迭代列表
			this.brandList.forEach(br => {
				let imgName = br.logoUrl;
				//2.设置图片的显示地址
				br.imgUrl = BASE + `/Brand/showImg/${imgName}`;
			});
			//5.保存总记录，执行分页
			this.totalCount = resp.total;
			})
		},
	
	/* [2]分页相关方法 */
	reloadList(param, page) {
      //1.给当前页赋值
      this.curPage = page;
      //2.向后端获取列表
      list(this.curPage, this.pageSize, param)
        .then(resp => {
          console.log(resp);
          //3.获取列表成功，执行以下
          this.brandList = resp.data;
          //4.迭代列表设置图片地址
          this.brandList.forEach(br => {
            let imgName = br.logoUrl;
            let BASE = "http://localhost:8090/mall-sys";
            br.imgUrl = BASE + `/Brand/showImg/${imgName}`;
          });
          //5.保存总记录，执行分页
          this.totalCount = resp.total;
        })
        .catch(error => {
          console.error('获取品牌列表失败:', error);
        });
    },
    
    /* 分页按钮触发函数 */
    reloadPage(newPage) {
      //1.抓取非空搜索表单的数据
      let param = pickForm(this.searchForm);
      //2.重新加载列表
      this.reloadList(param, newPage);
    },
	
	/* [3]对话框相关方法 */
	handleClose(){
	   /* --请填入代码(3)--  */
	},

	doSearch() {
		let param = pickForm( this.searchForm );
		this.getBrandList(param, 1);
	},

	// 编辑品牌
	handleEdit(index, row) {
		this.opMode = 'edit';
		this.dialogTitle = '编辑品牌';
		this.showFormBox = true;
		// 将当前行的数据赋值给表单对象
		this.brandForm = { ...row };
		// 确保showStatus是数字类型（0或1）
		this.brandForm.showStatus = parseInt(row.showStatus) || 0;
		// 如果已经有图片，设置文件列表
		if (row.logoUrl) {
		  this.imgUrl = row.logoUrl;
		  let BASE = "http://localhost:8090/mall-sys";
		  // 将文件名设置为"品牌名称+Logo"的格式
		  const brandName = row.brandName || '品牌';
		  this.fileList = [{ name: brandName + 'Logo', url: BASE + `/Brand/showImg/${row.logoUrl}` }];
		}
		this.disableSave = false;
		this.tips = "图片已存在(允许提交)";
	},

	onClose(){
	    /* --请填入代码(4)--  */
	},

	showAddBox(){
		this.opMode = 'add';
		this.dialogTitle = '添加品牌';
		this.showFormBox = true;
		this.brandForm = {};
	},

	saveBrandData(){ 
		// 添加表单验证
		this.$refs.brandFormRef.validate((valid) => {
			if (valid) {
				// 实现添加品牌的逻辑
				if (this.opMode === 'add') {
					this.doAddBrand();
				} else {
					// 调用更新品牌的方法
					this.doUpdateBrand();
				}
			} else {
				// 表单验证失败
				this.$message.error('请正确填写品牌信息');
				return false;
			}
		});
		},
	
	doAddBrand() {
		let bdName = this.brandForm.brandName;
		//1.把 logo 名称填上
		this.brandForm.logoUrl = this.imgUrl;
		// 确保showStatus有值，1表示启用，0表示禁用
		this.brandForm.showStatus = this.brandForm.showStatus === true ? 1 : 0;

		addBrand(this.brandForm)
			.then(resp => {
				// 检查响应是否成功
				if (resp) {
					//(1)提示成功信息。
					this.$message("添加【" + bdName + "】成功。");
					this.showFormBox = false;
					//(2)重新加载列表
					this.searchForm.id = "";
					this.searchForm.brandName = "";
					let param = pickForm(this.searchForm);
					// 修复：使用this.getBrandList和正确的参数
					this.getBrandList(param, 1);
				} else {
					// 处理响应异常情况
					this.$message.error('添加品牌失败：未知错误');
				}
			})
			.catch(error => {
				// 处理请求异常
				console.error('添加品牌请求失败：', error);
				this.$message.error('添加品牌失败，请稍后重试');
			});
	},

	doUpdateBrand(){
		let bdName = this.brandForm.brandName;
		// 如果有新上传的图片，则更新logoUrl
		if (this.imgUrl) {
		  this.brandForm.logoUrl = this.imgUrl;
		}
		// 确保showStatus有值，1表示启用，0表示禁用
		this.brandForm.showStatus = this.brandForm.showStatus === true ? 1 : 0;
		
		console.log('准备发送的更新数据:', this.brandForm);
		
		updateBrand(this.brandForm)
		  .then(resp => {
			console.log('更新品牌响应:', resp);
			// 检查响应是否成功 - 更通用的判断方式
			if (resp && (resp.code === 200 || resp.success || resp.status === 200)) {
			  this.$message.success("更新【" + bdName + "】品牌成功");
			  this.showFormBox = false;
			  // 重载列表
			  let param = pickForm(this.searchForm);
			  this.getBrandList(param, this.curPage);
			} else {
			  console.error('更新品牌失败，响应数据:', resp);
			  this.$message.error('更新品牌失败：' + (resp && resp.message ? resp.message : '未知错误'));
			}
		  })
		  .catch(error => {
			console.error("更新品牌失败:", error);
			const message = (error.response && error.response.data && error.response.data.message) || error.message || '未知错误';
			this.$message.error("更新品牌失败: " + message);
		  });
	},
	
	// 删除品牌
	handleDelete(index, row){
		this.$confirm('此操作将永久删除该品牌, 是否继续?', '提示', {
		  confirmButtonText: '确定',
		  cancelButtonText: '取消',
		  type: 'warning'
		}).then(() => {
		  console.log('准备删除的品牌ID:', row.id);
		  
		  deleteBrand(row.id)
			.then(resp => {
			  console.log('删除品牌响应:', resp);
			  // 检查响应是否成功 - 更通用的判断方式
			  if (resp && (resp.code === 200 || resp.success || resp.status === 200)) {
				this.$message.success("删除品牌成功");
				// 重新加载列表
				let param = pickForm(this.searchForm);
				this.getBrandList(param, this.curPage);
			  } else {
				console.error('删除品牌失败，响应数据:', resp);
				this.$message.error('删除品牌失败：' + (resp && resp.message ? resp.message : '未知错误'));
			  }
			})
			.catch(error => {
			  console.error("删除品牌失败:", error);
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
			  this.$message.error("删除品牌失败: " + message);
			});
		}).catch(() => {
		  this.$message.info("已取消删除");
		});
	},	
	
	/* [4]文件上传相关方法 */
	handlePreview(){ },
	handleRemove(){ },
	handleSuccess(){
	    /* --请填入代码(8)--  */
	},
	
	beforeUpload( file ) {
		console.log("[2]beforeUpload()..");
		let size = file.size / 1024 / 1024;
		if (size >= 2) {
			this.$message("文件大小不能超过 2MB.");
			return false;
		}
		return true;
	},
	
	httpRequest(param) {
		console.log("[3]httpRequest()..");
		let FD = new FormData();
		FD.append("file", param.file);
		FD.append("userId", "100"); // 假ID
		uploadFile(FD)
			.then(resp => {
			this.imgUrl = resp.fileName;
			this.disableSave = false;
			this.tips = "图片已经上传";
			this.$message("图片上传成功。");
			// 更新fileList，将文件名设置为"品牌名称+Logo"
			const brandName = this.brandForm.brandName || '品牌';
			this.fileList = [{ 
			  name: brandName + 'Logo', 
			  url: resp.fileName, 
			  uid: param.file.uid
			}];
			});
		},

	submitUpload() {
		//1.这里一个执行方法[点上传时]
		console.log("[1]submitUpload()..");
		this.$refs.upload.submit();
		},

	},

	
  mounted(){
	 this.doSearch();
  },
  created(){
	 /* --请填入代码(13)--  */
  }
}
</script>

<style scoped>
.el-button span { color:white; }
.el-card .el-dialog__body{ padding-top:0px; }
</style>