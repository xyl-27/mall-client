<template>
  <div v-loading="loading">
    <!-- 1. 这是页签栏 -->
    <el-tabs type="border-card">
      <el-tab-pane>
        <span slot="label"><i class="el-icon-date"></i>属性分组</span>        
      </el-tab-pane>
      <el-tab-pane label="添加属性分组">添加属性分组</el-tab-pane>
    </el-tabs>
  
    <el-row :gutter="24">
    
      <!-- 2. 左边的卡片 -->
      <el-col :span="6">
      
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>请选择分类</span>            
          </div>
          <!-- 树形菜单区域 [START]-->
          <el-tree
              ref="categoryTree"
              class="filter-tree"
              :data="categoryList"
              :props="defaultProps"
              accordion
              default-expand-all
              node-key="id"
              hightlight-current
              @node-click="handleNodeClick"
              height="500px">
          </el-tree>
        </el-card>    
        
      </el-col>      
      
      <el-col :span="18">      
        <el-card class="box-card">
        
            <!-- {1}搜索框 -->
            <el-form :inline="true" 
                :model="searchForm" class="demo-form-inline">
                
              <el-form-item id="el-categoryName" label="当前类别:">
                <el-input                    
                    :value="curSelect.categoryName"
                    readonly>
                </el-input>
              </el-form-item>            
                
              <el-form-item label="分组名称:">
                <el-input v-model="searchForm.attrName" 
                    placeholder="分组名称"></el-input>
              </el-form-item>
              
              <el-form-item>
                <el-button type="primary" @click="onSearch">查询</el-button>
                <el-button type="primary" @click="showAddBox">新增分组</el-button>
              </el-form-item>
            </el-form>        
        
        <!-- {2}用户表格 -->
        <el-table
            :data="attrGroupList"
            style="width: 100%">    

            <el-table-column
              prop="id"
              label="编号"
              width="80">
            </el-table-column>
            
            <el-table-column
              prop="groupName"
              label="分组名称"
              width="130">
            </el-table-column>
            
            <el-table-column    
              prop="categoryId"
              label="类别ID"
              width="80">
            </el-table-column>

            <el-table-column    
              prop="descript"
              label="类别描述"
              show-overflow-tooltip
              width="150">
            </el-table-column>

            <el-table-column    
              prop="icons"
              label="图标"
              width="80">
            </el-table-column>
            
            <el-table-column    
              prop="sort"
              label="排序"
              width="80">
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
        
        <!-- {3}这是分页条 -->
        <el-pagination
          background
          layout="prev, pager, next"
          :total="totalCount"
          :current-page="curPage"
          :page-size="pageSize"
          @current-change="reloadPage" >
        </el-pagination>

        </el-card>
        
        <!-- 4. 添加属性对话框 -->
        <el-dialog :title="dialogTitle" :visible.sync="showFormBox" width="60%" 
            :before-close="handleClose" style="padding: 0px 0px;"
            @close="onClose" :close-on-click-modal="false">
            <el-form :model="attrGroupForm" ref="brandFormRef" 
                :rules="groupFormRules">            
                <el-form-item label="分组名称" prop="groupName" 
                    style="margin-top:0px;">
                    <el-input v-model="attrGroupForm.groupName"></el-input> 
                </el-form-item>

                <el-form-item label="所属类别" prop="categoryId"
                    style="margin-top:5px;">
                          <el-cascader
                            v-model="curSelect.pIdArr"
                            :options="categoryList"            
                            :props="{label:'categoryName',value:'id'}"
                            disabled
                            @change="cascaderChange"></el-cascader>
                </el-form-item>

                <el-form-item label="分组描述" prop="descript" 
                    style="margin-top:0px;">
                    <el-input v-model="attrGroupForm.descript"></el-input> 
                </el-form-item>
                
                <el-form-item label="分组图标" prop="icons" 
                    style="margin-top:0px;">
                    <el-input v-model="attrGroupForm.icons"></el-input> 
                </el-form-item>
                
                <el-form-item label="分组排序" prop="sort" 
                    style="margin-top:0px;">
                    <el-input v-model="attrGroupForm.sort"></el-input> 
                </el-form-item>

                <!-- [添加其它同类项] -->

            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="showFormBox=false">取消</el-button>
                <el-button type="primary" @click="saveAttrData">确定</el-button>
            </span>
        </el-dialog>
        
        <!-- 5. 编辑属性对话框 -->        
        
      </el-col>
    </el-row>

  </div>
</template>

<script>
import { getCategoryList, getPids } from '@/api/pms_category.js'
import { 
    getAttrGroupList, 
    addAttrGroup, 
    updateAttrGroup,
    deleteAttrGroup
} from '@/api/pms_attr_group.js'

import {
    pickForm,
    numToBool,
    boolToNum
} from '@/utils/common.js'

export default {
  name: 'Category',
  data () {
    return {
        //1.当前选择类别
        curSelect:{
            categoryId:'',
            categoryName:'',
            pIdArr:[],
        },
        attrGroupList:[],
        categoryList: [],
        defaultProps:{
            children: 'children',
            label: 'categoryName'
        },
        searchForm:{ 
            attrName: ''
        },        
        cateFormRules:{},
        opType:'',
        btnText:'',
        
        curPage:1,
        totalCount:0,
        pageSize:10,
        
        showFormBox: false,
        opMode: 'add',
        dialogTitle: '',
        attrGroupForm:{
            groupName:'',
            categoryId:'',
            descript:'',
            icons:'',
            sort:0,
        },
        loading: false,
        groupFormRules:{  /* 表单验证规则 */
            groupName:[
                {required:true, message:'请输入分组名称',trigger:'blur'},
                {min:3, max:10, message:'输入长度要求:(3-10)',trigger:'blur'},
            ],
            sort:[
                {required:true, message:'请输入分组排序', trigger:'blur'},
                {pattern:/^\d{1,2}$/, message:'请输入整数', trigger:'blur'},
            ],
        }
    }
  },
  methods:{  
    clearForm(){
        this.attrGroupForm = {
            groupName:'',
            categoryId:'',
            descript:'',
            icons:'',
            sort:'',
        }
    },
    
    // 递归处理分类数据，确保叶子节点正确显示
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
    },
    
    loadAttrGroupList( categoryId, page ){
        console.log('加载属性分组列表 - 分类ID:', categoryId, '页码:', page);
        // 准备查询参数
        let param = pickForm(this.searchForm);
        // 修正参数名称：将前端的attrName映射为后端期望的groupName
        if (param.attrName) {
            param.groupName = param.attrName;
            delete param.attrName;
        }
        param.categoryId = categoryId;
        console.log('请求参数:', param);
        console.log('pageSize:', this.pageSize);
        console.log('完整请求:', `/AttrGroup/list/${page}/${this.pageSize}`);
        // 调用API获取属性分组列表
        this.loading = true;
        getAttrGroupList(page, this.pageSize, param)
            .then(resp => {
                this.loading = false;
                console.log('API响应完整数据:', resp);
                // 处理响应数据 - 简化逻辑，与Brand.vue保持一致
                this.attrGroupList = resp.data;
                this.totalCount = resp.total;
                console.log('最终属性分组列表:', this.attrGroupList);
                console.log('总记录数:', this.totalCount);
            })
            .catch(error => {
                this.loading = false;
                console.error('加载属性分组列表失败:', error);
                this.$message.error('加载属性分组列表失败，请稍后重试');
                this.attrGroupList = [];
                this.totalCount = 0;
            });
    },

    
    handleNodeClick(row, node, component){
        console.log('当前点击节点：', row);
        this.attrGroupList = [];
        // 检测是否为叶子节点（通过判断是否存在子节点数组）
        if (!row.children || row.children.length === 0) {
            // 【叶子节点逻辑】：选中作为所属类别
            this.curSelect = {
                categoryId: row.id,
                categoryName: row.categoryName,
                pIdArr: []
            };
            this.clearForm(); // 清空表单（若有）
            // 加载所属类别的属性分组列表
            getPids(row.id).then(resp => {
                this.curSelect.pIdArr = resp.data;
                console.log("所属类别父级ID数组：", resp.data);
                this.curPage = 1;
                this.loadAttrGroupList(row.id, 1);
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

    handleEdit(index, row){
        // 设置为编辑模式
        this.opMode = 'edit';
        this.dialogTitle = '编辑属性分组';
        // 清空表单
        this.clearForm();
        // 复制行数据到表单
        this.attrGroupForm = {...row};
        this.attrGroupForm.categoryId = this.curSelect.categoryId;
        this.attrGroupForm.categoryName = this.curSelect.categoryName;
        // 显示对话框
        this.showFormBox = true;
    },

    handleDelete(index, row){
        if (!row || !row.id) {
            this.$message.error('参数错误，请选择要删除的属性分组');
            return;
        }
        
        this.$confirm('确定要删除该属性分组吗？', '删除确认', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        }).then(() => {
            this.loading = true;
            deleteAttrGroup(row.id)
                .then(resp => {
                    this.loading = false;
                    if (resp && (resp.result === 'success' || resp.code === 200 || resp.success === true)) {
                        this.$message({message: '删除成功', type: 'success'});
                        // 重新加载列表
                        let param = pickForm(this.searchForm);
                        param.categoryId = this.curSelect.categoryId;
                        this.loadAttrGroupList(this.curSelect.categoryId, this.curPage);
                    } else {
                        this.$message.error('删除失败：' + (resp.message || resp.msg || '未知错误'));
                    }
                })
                .catch(error => {
                    this.loading = false;
                    console.error('删除属性分组失败:', error);
                    this.$message.error('删除失败，请稍后重试');
                });
        }).catch(() => {
            // 用户取消删除
        });
    },
    onSearch(){
        let param = pickForm(this.searchForm);
        param.categoryId = this.curSelect.categoryId;
        this.curPage = 1;
        this.loadAttrGroupList(this.curSelect.categoryId, 1);
    },
    reloadPage(newPage){
        this.curPage = newPage;
        let param = pickForm(this.searchForm);
        param.categoryId = this.curSelect.categoryId;
        this.loadAttrGroupList(this.curSelect.categoryId, newPage);
    },

    /* ------------------- [ 对话框 ] ------------------------ */
    handleClose(){
        this.showFormBox = false;
    },

    onClose(){
        this.clearForm();
    },

    cascaderChange(value){
        if (value && value.length > 0) {
            this.attrGroupForm.categoryId = value[value.length - 1];
        }
    },

    saveAttrData(){
        // 添加表单验证
        if (this.$refs && this.$refs.brandFormRef) {
            this.$refs.brandFormRef.validate((valid) => {
                if (valid) {
                    this.attrGroupForm.categoryId = this.curSelect.categoryId;
                    
                    // 根据当前模式选择调用添加或更新API
                    if (this.opMode === 'edit' && this.attrGroupForm.id) {
                        // 编辑模式
                        this.doUpdateAttrGroup();
                    } else {
                        // 添加模式
                        this.doAddAttrGroup();
                    }
                }
            });
        } else {
            // 如果没有表单验证，直接提交
            this.attrGroupForm.categoryId = this.curSelect.categoryId;
            if (this.opMode === 'edit' && this.attrGroupForm.id) {
                this.doUpdateAttrGroup();
            } else {
                this.doAddAttrGroup();
            }
        }
    },

    showAddBox(){
        // 设置为添加模式
        this.opMode = 'add';
        this.dialogTitle = '新增属性分组';
        this.clearForm();
        this.showFormBox = true;
        this.attrGroupForm.categoryId = this.curSelect.categoryId;
        this.attrGroupForm.categoryName = this.curSelect.categoryName;
    },
    
    doAddAttrGroup(){
        this.loading = true;
        addAttrGroup(this.attrGroupForm)
            .then(resp => {
                this.loading = false;
                if (resp && (resp.result === 'success' || resp.code === 200 || resp.success === true)) {
                    this.showFormBox = false;
                    let groupName = this.attrGroupForm.groupName;
                    this.$message({message: '添加属性分组【' + groupName + '】成功', type: 'success'});
                    // 重新加载列表
                    this.loadAttrGroupList(this.curSelect.categoryId, this.curPage);
                } else {
                    this.$message.error('添加失败：' + (resp.message || resp.msg || '未知错误'));
                }
            })
            .catch(error => {
                this.loading = false;
                console.error('添加属性分组失败:', error);
                this.$message.error('添加失败，请稍后重试');
            });
    },
    
    doUpdateAttrGroup(){
        this.loading = true;
        updateAttrGroup(this.attrGroupForm)
            .then(resp => {
                this.loading = false;
                if (resp && (resp.result === 'success' || resp.code === 200 || resp.success === true)) {
                    this.showFormBox = false;
                    let groupName = this.attrGroupForm.groupName;
                    this.$message({message: '更新属性分组【' + groupName + '】成功', type: 'success'});
                    // 重新加载列表
                    this.loadAttrGroupList(this.curSelect.categoryId, this.curPage);
                } else {
                    this.$message.error('更新失败：' + (resp.message || resp.msg || '未知错误'));
                }
            })
            .catch(error => {
                this.loading = false;
                console.error('更新属性分组失败:', error);
                this.$message.error('更新失败，请稍后重试');
            });
    },
    
    handleEditClose(){
        this.showFormBox = true;
        this.opMode = 'edit';
    },
    onEditClose(){
        this.clearForm();
    },
    updateAttrData(){
        // 这个方法与saveAttrData功能重复，可以保留但实际不会被调用
        this.saveAttrData();
    },
    
    chgValType(){
        console.log( "+------------------------------------------+" );
        console.log( "{TRACE} chgValType().." );
        this.attrGroupForm.attrValue = "";
        console.log( "+------------------------------------------+" );
    }
  },
  created(){
    // 初始化加载分类列表
    getCategoryList().then(
        resp => {
            // 处理categoryList数据，确保叶子节点正确标识
            this.categoryList = this.processCategoryData(resp.data);
        }
    );
  }
}
</script>

<style>
span.el-tree-node__label{
    font-size:16px;
}
#confirm span{ color:white; }
.filter-tree{
    overflow: auto; height:450px; 
    max-height: 450px;
}
#el-categoryName .el-input__inner{
    color:#CCC;
}
:deep(.el-tree-node > .el-tree-node__children){
    overflow: visible;
}
</style>