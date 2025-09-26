<template>
  <div>
    <el-tabs type="border-card">
      <el-tab-pane>
        <span slot="label"><i class="el-icon-date"></i>销售属性</span>        
      </el-tab-pane>
      <el-tab-pane label="添加销售属性">添加销售属性</el-tab-pane>
    </el-tabs>

    <el-row :gutter="24">
      <!-- 左边的卡片 -->
      <el-col :span="6">
        <!--【1:el-card】 [START]-->
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>请选择分类</span>
          </div>
          
          <el-tree
            ref="categoryTree"
            class="filter-tree"
            :data="categoryList"
            :props="defaultProps"
            accordion
            default-expand-all
            node-key="id"
            highlight-current
            @node-click="handleNodeClick"
            height="450px">
          </el-tree>
        </el-card>
        <!--【1:el-card】 [END]-->
      </el-col>

      <el-col :span="18">
        <el-card class="box-card">
          <div style="height:30px;">
            <span>当前显示类别: </span>
            <span id="spTitle">{{curSelect.categoryName}}</span>
          </div>
          
          <!--【2:搜索框】【START】-->
          <el-form :inline="true"
            :model="searchForm" class="demo-form-inline">
            <el-form-item label="销售属性名">
              <el-input v-model="searchForm.attrName"
                placeholder="输入销售属性名"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="onSearch">查询</el-button>
              <el-button type="primary" @click="doShowAddForm">新增销售属性</el-button>
            </el-form-item>
          </el-form>
          <!--【2:搜索框】【END】-->

          <!--【3:用户表格】【START】-->
          <el-table
            :data="goodsAttrList"
            style="width: 100%">
            <el-table-column
              prop="id"
              label="编号"
              width="80">
            </el-table-column>
            <el-table-column
              prop="attrName"
              label="销售属性名"
              width="150">
            </el-table-column>
            <el-table-column 
              prop="attrTypeName"
              label="属性类型"
              width="80">
            </el-table-column>
            <el-table-column 
              prop="valueTypeName"
              label="值类型"
              width="80">
            </el-table-column>
            <el-table-column 
              prop="attrValue"
              label="可选值"
              width="180">
            </el-table-column>
            <el-table-column
              label="状态"
              width="80">
              <template slot-scope="scope">
                <span>{{scope.row.enable==1 ? '启用':'停用'}}</span>              
              </template>
            </el-table-column>
            <el-table-column label="操作">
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
          <!--【3:用户表格】【END】-->

          <!--【4:分页条】【START】-->
          <el-pagination
            background
            layout="prev, pager, next"
            :total="totalCount"
            :current-page="curPage"
            @current-change="reloadPage" >
          </el-pagination>
          <!--【4:分页条】【END】-->

        </el-card>

        <!--【5:添加销售属性对话框】【START】-->
        <el-dialog title="新增销售属性" :visible.sync="showAddForm"
          width="60%"
          :before-close="handleClose" style="padding: 0px 0px;"
          :close-on-click-modal="false"
          @close="onClose" >
          <el-form :model="attrForm" ref="brandFormRef">
              <el-form-item label="属性名称" prop="attrName"
                style="margin-top:0px;">
                <el-input v-model="attrForm.attrName"></el-input> 
              </el-form-item>
              
              <el-form-item label="属性类型" prop="attrType"
                style="margin-top:5px;">
              <el-select v-model="attrForm.attrType"
                :disabled="true"
                clearable placeholder="请选择">
                <el-option label="基础属性" :value="1"></el-option>
                <el-option label="销售属性" :value="2"></el-option>
              </el-select>
              </el-form-item>

              <el-form-item label="值类型" prop="valueType"
                style="margin-top:5px;">
              <el-select v-model="attrForm.valueType"
                @change="chgValType"
                clearable placeholder="请选择">
                <el-option label="单值" :value="1"></el-option>
                <el-option label="多值" :value="2"></el-option>
              </el-select>
              </el-form-item>
              
              <el-form-item label="可选值" prop="attrValue"
                style="margin-top:5px;">
                <el-select
                  v-if="attrForm.valueType==1"
                  v-model="attrForm.attrValue"
                  key="single"
                  filterable
                  allow-create
                  default-first-option>
                  <el-option
                    v-for="option in attrValueOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value">
                  </el-option>
                </el-select>
                <el-select
                  v-else
                  v-model="attrForm.attrValue"
                  key="multi"
                  multiple
                  filterable
                  allow-create
                  default-first-option>
                  <el-option
                    v-for="option in attrValueOptions"
                    :key="option.value"
                    :label="option.label"
                    :value="option.value">
                  </el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item label="所属分组" prop="attrGroupId"
                style="margin-top:5px;">
                <el-select                     
                  v-model="attrForm.attrGroupId"
                  placeholder="请选择"
                  style="width: 300px">
                  <el-option
                  v-for="item in group_ops"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
              
              <el-form-item label="所属类别" prop="categoryId"
                style="margin-top:5px;">
                <el-cascader
                  v-model="attrForm.pIdArr"
                  :options="categoryList"
                  :props="{label:'categoryName',value:'id',emitPath: true,lazy: false,expandTrigger: 'hover'}"
                  @change="cascaderChange"
                  style="width: 300px"></el-cascader>
              </el-form-item>                
              
              <el-form-item label="可否检索"
                prop="searchEnable"
                style="margin-top:5px;">
                <el-switch
                  v-model="attrForm.searchEnable"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  :active-value="1"
                  :inactive-value="0" >
                </el-switch>
              </el-form-item>
              
              <el-form-item label="启用状态" prop="enable"
                style="margin-top:5px;">
                <el-switch
                  v-model="attrForm.enable"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  :active-value="1"
                  :inactive-value="0" >
                  </el-switch>
              </el-form-item>
          </el-form>
          <span slot="footer" class="dialog-footer">
            <el-button @click="showAddForm=false">取消</el-button>
            <el-button type="primary" @click="saveAttrData">确定</el-button>
          </span>
        </el-dialog>
        <!--【5:添加销售属性对话框】【END】-->
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getSaleAttrList, addSaleAttr, updateSaleAttr, deleteSaleAttr } from '@/api/pms_sale_attr.js'
import { getCategoryList, getPids } from '@/api/pms_category.js'
import { pickForm, pickData, getArrayVal } from '@/utils/common.js'

var fields = [ 
	"id", "attrName", "attrType", "valueType",
	"attrValue", "enable", "categoryId",
	"searchEnable", "attrGroupId" ];

function convertObj( form ){
	let attrObj = pickData( fields, form );
	attrObj.attrValue = getArrayVal( form.attrValue );
	if( form.pIdArr && form.pIdArr[2] ){
		attrObj.categoryId = form.pIdArr[2];
	}
	console.log("{TRACE}转换后对象:%o", attrObj);
	return attrObj;
}

function copyForm(source, target) {
    for (var key in source) {
        if (source.hasOwnProperty(key)) {
            target[key] = source[key];
        }
    }
    return target;
}

export default {
  name: 'SaleAttr',
  data () {
    return {
		curSelect:{
			categoryId: '',
			categoryName: '',
			pIdArr: []
		},
		categoryId:'',
		goodsAttrList:[],
		categoryList: [],
		defaultProps:{
			children: 'children',
            label: 'categoryName'
		},
		searchForm:{ 
			attrName: ''
		},

		categoryForm:{
			id:'',
			categoryName:'',
			parentId:'',
			pIds:'',
			showStatus:'',
			sort:''
		},
		
		group_ops:[
			{ value:10, label: '主体' },
			{ value:11, label: '基本信息' },
			{ value:12, label: '存储' },
			{ value:13, label: '屏幕' },
			{ value:14, label: '电池信息' },
			{ value:15, label: '操作系统' },
			{ value:16, label: '网络支持' },
		],
		
		cateFormRules:{},
		opType:'',
		btnText:'',
		
		curPage:1,
		totalCount:0,
		pageSize:10,
		
		showForm:'',           /* value: add, edit */
		showAddForm: false,
		attrForm:{
			attrName:'',
			attrType:2,
			valueType:'',
			attrValue:'',
			enable:0,
			categoryId:'',
			searchEnable:0,
			pIdArr:[],
			attrGroupId:''
		},
		// 预设的可选值列表
		attrValueOptions: [
			{ label: '黑色', value: '黑色' },
			{ label: '白色', value: '白色' },
			{ label: '红色', value: '红色' },
			{ label: '蓝色', value: '蓝色' },
			{ label: '绿色', value: '绿色' },
			{ label: '黄色', value: '黄色' },
			{ label: '金色', value: '金色' },
			{ label: '银色', value: '银色' },
			{ label: '灰色', value: '灰色' },
			{ label: '粉色', value: '粉色' },
			{ label: '紫色', value: '紫色' },
			{ label: '橙色', value: '橙色' },
			{ label: '16GB', value: '16GB' },
			{ label: '32GB', value: '32GB' },
			{ label: '64GB', value: '64GB' },
			{ label: '128GB', value: '128GB' },
			{ label: '256GB', value: '256GB' },
			{ label: '512GB', value: '512GB' },
			{ label: '1TB', value: '1TB' },
			{ label: '全网通', value: '全网通' },
			{ label: '移动版', value: '移动版' },
			{ label: '联通版', value: '联通版' },
			{ label: '电信版', value: '电信版' },
			{ label: '标准版', value: '标准版' },
			{ label: '高配版', value: '高配版' },
			{ label: '尊享版', value: '尊享版' }
		]
	}
  },
  methods:{ 
	clearForm(){ 
		this.attrForm = { 
			attrName:'', 
			attrType:2, 
			valueType:'', 
			attrValue:[], 
			enable:0, 
			/* categoryId:'', */ 
			searchEnable:0,
			attrGroupId:'',
			/* pIdArr:[] */ 
		} 
	},
	handleNodeClick(row, node, component){ 
		console.log('当前点击节点：', row); 
		this.goodsAttrList = []; 
		// 检测是否为叶子节点（通过判断是否存在子节点数组） 
		if (!row.children || row.children.length === 0) { 
			// 【叶子节点逻辑】：选中作为所属类别 
			this.curSelect = { 
			categoryId: row.id, 
			categoryName: row.categoryName 
			}; 
			this.clearForm(); // 清空表单（若有） 
			// 加载所属类别的属性列表 
			getPids(row.id).then(resp => { 
			this.curSelect.pIdArr = resp.data; 
			console.log("所属类别父级ID数组：", resp.data); 
			this.loadAttrList({ 
			categoryId: row.id, 
			attrType: 2 
			}); 
			}); 
		} else { 
			// 【非叶子节点逻辑】：展开子节点列表 
			const treeRef = this.$refs.categoryTree; 
			if (treeRef) { 
			// 调用el-tree内置方法展开节点 
			treeRef.store.nodesMap[row.id].expanded = true; 
			} 
		} 
	},
	loadAttrList( param ){
		console.log('加载销售属性列表参数:', param);
		getSaleAttrList(this.curPage, this.pageSize, param)
			.then(resp => {
				console.log('销售属性列表响应:', resp);
				// 处理响应数据，确保格式正确
				if (resp && resp.data) {
					this.goodsAttrList = resp.data;
					// 正确获取总条数，应该从resp.total获取而不是当前页数据长度
					this.totalCount = resp.total || resp.data.length;
				} else if (resp && Array.isArray(resp)) {
					// 如果直接返回了数组，可能是后端接口格式不一致
					this.goodsAttrList = resp;
					this.totalCount = resp.length;
				} else {
					console.error('无效的响应数据格式:', resp);
					this.goodsAttrList = [];
					this.totalCount = 0;
				}
				// 处理属性值，将字符串形式的多值转换为数组
				this.goodsAttrList.forEach(item => {
					if (item.valueType === 2 && item.attrValue) {
						item.attrValue = item.attrValue.split(';');
					}
					// 添加属性类型名称
					item.attrTypeName = item.attrType === 2 ? '销售属性' : '基础属性';
					// 添加值类型名称
					item.valueTypeName = item.valueType === 2 ? '多值' : '单值';
				});
			})
			.catch(error => {
				console.error('加载销售属性列表失败:', error);
				this.$message.error('加载销售属性列表失败，请稍后重试');
				this.goodsAttrList = [];
				this.totalCount = 0;
			});
	},
	handleEdit(index, row){
		// 设置为编辑模式
		this.showForm = 'edit';
		// 先清空表单
		this.clearForm();
		// 复制行数据到表单
		this.attrForm = copyForm(row, this.attrForm);
		this.attrForm.categoryId = this.curSelect.categoryId;
		this.attrForm.categoryName = this.curSelect.categoryName;
		this.attrForm.pIdArr = this.curSelect.pIdArr;
		// 设置属性值
		this.setAttrValue(this.attrForm.attrValue, this.attrForm);
		// 显示对话框
		this.showAddForm = true;
		// 修改对话框标题以明确是编辑模式
		this.$nextTick(() => {
			const dialogTitle = this.$el.querySelector('.el-dialog__title');
			if (dialogTitle) {
				dialogTitle.textContent = '编辑销售属性';
			}
		});
	},
	handleDelete(index, row){
		if (!row || !row.id) {
			this.$message.error('参数错误，请选择要删除的销售属性');
			return;
		}
		
		this.$confirm('确定要删除该销售属性吗？', '删除确认', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(() => {
			deleteSaleAttr(row.id)
				.then(resp => {
					if (resp.result === 'success' || resp.code === 200) {
						this.$message({message: '删除成功', type: 'success'});
						// 重新加载列表
						let param = pickForm(this.searchForm);
						param.categoryId = this.curSelect.categoryId;
						param.attrType = 2;
						this.loadAttrList(param);
					} else {
						this.$message.error('删除失败：' + (resp.message || resp.msg || '未知错误'));
					}
				})
				.catch(error => {
					console.error('删除销售属性失败:', error);
					this.$message.error('删除失败，请稍后重试');
				});
		}).catch(() => {
			// 用户取消删除
		});
	},
	
	onSearch(){
		let param = pickForm(this.searchForm);
		param.categoryId = this.curSelect.categoryId;
		param.attrType = 2;
		this.curPage = 1;
		this.loadAttrList(param);
	},
	
	reloadPage(newPage){
		this.curPage = newPage;
		let param = pickForm(this.searchForm);
		param.categoryId = this.curSelect.categoryId;
		param.attrType = 2;
		this.loadAttrList(param);
	},
	
	doShowAddForm(){
		// 设置为添加模式
		this.showForm = 'add';
		this.clearForm();
		this.showAddForm = true;
		console.log("{PRINT}attrForm:%o", this.attrForm);
		this.attrForm.categoryId = this.curSelect.categoryId;
		this.attrForm.categoryName = this.curSelect.categoryName;
		this.attrForm.pIdArr = this.curSelect.pIdArr;
	},
	
	handleClose(){
		console.log("handleClose()..");
		this.showAddForm = false;
	},
	
	onClose(){
		console.log('对话框关闭');
		this.clearForm();
	},
	
	// 将setAttrValue函数移动到methods内部
	setAttrValue(attrValue, dest) {
		// 添加空值检查
		if (!attrValue) {
			dest.valueType = 1;
			dest.attrValue = '';
			return;
		}
		// 检查attrValue是否已经是数组
		if (Array.isArray(attrValue)) {
			dest.valueType = attrValue.length > 1 ? 2 : 1;
			dest.attrValue = attrValue;
		} else {
			// 字符串类型，按照原来的逻辑处理
			var data = attrValue.split(";");
			if (data.length == 1) {
				dest.valueType = 1;
			} else {
				dest.valueType = 2;
				dest.attrValue = data;
			}
		}
	},
	
	cascaderChange(value){
		if (value && value.length > 0) {
			this.attrForm.categoryId = value[value.length - 1];
		}
		console.log('级联选择变化:', value);
	},
	
	saveAttrData() {
		// 添加表单验证
		if (this.$refs && this.$refs.brandFormRef) {
			this.$refs.brandFormRef.validate((valid) => {
				if (valid) {
					let param = convertObj(this.attrForm);
					
					// 根据当前模式选择调用添加或更新API
					if (this.showForm === 'edit' && this.attrForm.id) {
						// 编辑模式
						updateSaleAttr(param)
							.then(resp => {
								if (resp && (resp.result === 'success' || resp.code === 200)) {
									this.showAddForm = false;
									let attrName = this.attrForm.attrName;
									this.$message({message: '更新销售属性【' + attrName + '】成功', type: 'success'});
									// 重新加载列表
									let loadParam = pickForm(this.searchForm);
									loadParam.categoryId = this.curSelect.categoryId;
									loadParam.attrType = 2;
									this.loadAttrList(loadParam);
								} else {
									this.$message.error('更新失败：' + (resp.message || resp.msg || '未知错误'));
								}
							})
							.catch(error => {
								console.error('更新销售属性失败:', error);
								this.$message.error('更新失败，请稍后重试');
							});
					} else {
						// 添加模式
						addSaleAttr(param)
							.then(resp => {
								if (resp && (resp.result === 'success' || resp.code === 200)) {
									this.showAddForm = false;
									let attrName = this.attrForm.attrName;
									this.$message({message: '添加销售属性【' + attrName + '】成功', type: 'success'});
									// 重新加载列表
									let loadParam = pickForm(this.searchForm);
									loadParam.categoryId = this.curSelect.categoryId;
									loadParam.attrType = 2;
									this.loadAttrList(loadParam);
								} else {
									this.$message.error('添加失败：' + (resp.message || resp.msg || '未知错误'));
								}
							})
							.catch(error => {
								console.error('添加销售属性失败:', error);
								this.$message.error('添加失败，请稍后重试');
							});
					}
				} else {
					// 表单验证失败
					this.$message.error('请正确填写销售属性信息');
					return false;
				}
			});
		} else {
			console.error('表单引用不存在，无法进行验证');
			this.$message.error('表单初始化未完成，请稍后重试');
		}
	},
	
	handleEditClose(){
		this.showEditForm = false;
	},
	onEditClose(){
		console.log('编辑对话框关闭');
		this.clearForm();
	},
	chgValType(){ 
		console.log( "+------------------------------------------+" ); 
		console.log( "{TRACE} chgValType().." ); 
		this.attrForm.attrValue = "";
		console.log( "+------------------------------------------+" ); 
	},
	// 获取分类的pid数组
	getPidArr(categoryId){
		if (!categoryId) return [];
		// 这里简化处理，实际应该调用接口获取完整的分类路径
		// 目前前端无法直接获取完整路径，返回一个包含当前分类ID的数组
		return [categoryId];
	},
	// 递归处理分类数据，移除空children数组，确保叶子节点正确显示
	processCategoryData(data) {
		if (!Array.isArray(data)) return data;
		return data.map(item => {
			const newItem = { ...item };
			// 如果children不存在或者为空数组，则移除children属性，确保正确显示为叶子节点
			if (!newItem.children || newItem.children.length === 0) {
				delete newItem.children;
			} else {
				// 递归处理子节点
				newItem.children = this.processCategoryData(newItem.children);
			}
			return newItem;
		});
	}
  },
  created(){
	getCategoryList().then(
		resp=>{
			// 处理categoryList数据，确保叶子节点正确标识
			this.categoryList = this.processCategoryData(resp.data);
		}
	);
  }
}
</script>

<style scoped>
span.el-tree-node__label{
	font-size:22px;
}
button span{
	font-size:16px;
	color:orange;
}
#confirm span{
	color:white;
}
.filter-tree{
	overflow: auto; height:450px; 
	max-height: 450px;
}
:deep(.el-tree-node > .el-tree-node__children){
	overflow: visible;
}
#spTitle{
	color:blue;
	font-weight:bold;
}
</style>




