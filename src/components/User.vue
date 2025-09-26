<template>
  <div>
  <!-- 【D01:el-tabs】【页签栏】 -->
  <el-tabs type="border-card">
    <el-tab-pane>
      <span slot="label"><i class="el-icon-date"></i>用户列表</span>
    </el-tab-pane>
    <el-tab-pane label="添加用户">添加用户</el-tab-pane>
  </el-tabs>

    <el-row :gutter="24">
  <!-- 【D02:el-col】【部门列表】 -->
  <el-col :span="5">
    <el-card class="box-card">
      <div slot="header" class="clearfix">
        <span>请选择部门</span>
        <el-button style="float: right; padding: 3px 0" type="text">操作按钮</el-button>
      </div>
      <el-tree
        :data="deptList"
        :props="defaultProps"
        accordion
        @node-click="handleNodeClick">
      </el-tree>
      
      
    </el-card>
  </el-col>


      <el-col :span="19">
  <el-card class="box-card">
    <!-- 【D03】[el-form][搜索框] -->
    <el-form :inline="true" :model="searchForm" class="demo-form-inline">
      <el-form-item label="用户名称">
        <el-input v-model="searchForm.account" placeholder="用户名称"></el-input>
      </el-form-item>

      <el-form-item label="角色">
        <el-select v-model="searchForm.roleId" placeholder="角色">
          <el-option label="请选择角色" value=""></el-option>
          <el-option v-for="(item, index) in roleList"
            :key="index" :label="item.label"
            :value="item.value"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
          <el-button type="primary" @click="onSearch">查询</el-button>
          <el-button type="primary" @click="doShowAddBox">添加</el-button>
          <el-button type="primary" @click="doBatchDelete">批量删除</el-button>
          <el-button type="primary" @click="doShowImportBox">批量导入</el-button>
        </el-form-item>
    </el-form>

          <!-- {2}用户表格 -->
        <el-table
          :data="userList"
          style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>

          <el-table-column
            prop="id"
            label="编号"
            width="80">
          </el-table-column>
          
          <el-table-column
            prop="account"
            label="帐号"
            width="100">
          </el-table-column>
          
          <el-table-column	
            prop="nickName"
            label="昵称"
            width="100">
          </el-table-column>

          <el-table-column	
            prop="phone"
            label="电话"
            width="150">
          </el-table-column>

          <el-table-column	
            prop="sex"
            label="性别"
            width="80">
          </el-table-column>
          
          <el-table-column	
            prop="no"
            label="工号"
            width="80">
          </el-table-column>

          <el-table-column	
            prop="deptName"
            label="部门"
            width="80">
          </el-table-column>
          
          <el-table-column	
            prop="roleName"
            label="角色"
            width="80">
          </el-table-column>
          
          <el-table-column	
            prop="createDate"
            label="创建日期"
            width="120">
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
          @current-change="reloadPage" >
        </el-pagination>

        </el-card>
      </el-col>
    </el-row>

    <!-- 5、[添加用户对话框] -->
    <el-dialog :title="dialogTitle" :visible.sync="showFormBox" width="60%" 
	:before-close="handleClose" style="padding:8px 15px;"
	@close="onClose" :close-on-click-modal="false" >
	<!-- 5.1 [放置表单] -->	 
	<el-form :model="userForm" :rules="userFormRules"
	   ref="userFormRef" >
		<el-form-item label="用户帐号" prop="account" 
			style="margin-top:5px;">
			<el-input v-model="userForm.account"></el-input> 
		</el-form-item>
		<el-form-item label="用户昵称" prop="nickName" 
		style="margin-top:5px;">
			<el-input v-model="userForm.nickName"></el-input> 
		</el-form-item>
		<el-form-item label="性别" prop="sex" 
		style="margin-top:5px;">
			<el-select v-model="userForm.sex" placeholder="请选择性别">
			  <el-option label="男" value="男"></el-option>
			  <el-option label="女" value="女"></el-option>
			</el-select>			
		</el-form-item>
		
	    <el-form-item label="角色">
		    <el-select v-model="userForm.roleId" placeholder="角色">
				<el-option label="请选择角色" value=""></el-option>
        <el-option 
            v-for="(item, index) in roleList"
            :key="index" 
            :label="item.label"
            :value="item.value"></el-option>	
		    </el-select>	
	    </el-form-item>
		
		<el-form-item label="工号" prop="no" 
		style="margin-top:5px;">
			<el-input v-model="userForm.no"></el-input> 
		</el-form-item>
		<el-form-item label="电邮" prop="email"
		style="margin-top:5px;">
			<el-input v-model="userForm.email"></el-input> 
		</el-form-item>
		<el-form-item label="电话" prop="phone"
		style="margin-top:5px;">
			<el-input v-model="userForm.phone"></el-input> 
		</el-form-item>
	</el-form>			
	<!-- 5.2 [放置 span] -->
	<span slot="footer" class="dialog-footer">
		<el-button @click="showFormBox=false">取消</el-button>
		<el-button type="primary" @click="doSaveUser">确定</el-button>
	</span>
</el-dialog>

    <!-- 6、[批量导入用户对话框] -->
    <el-dialog title="批量导入用户" :visible.sync="showImportBox" width="50%" 
	:before-close="handleCloseImport" :close-on-click-modal="false" >
	<!-- 6.1 [导入表单] -->	 
	<el-form :model="{roleId: importRoleId}" ref="importFormRef">
	    <el-form-item label="角色" prop="roleId" :rules="[{required: true, message: '请选择角色', trigger: 'change'}]">
		    <el-select v-model="importRoleId" placeholder="请选择角色">
				<el-option label="请选择角色" value=""></el-option>
        <el-option 
            v-for="(item, index) in roleList"
            :key="index" 
            :label="item.label"
            :value="item.value"></el-option>	
		    </el-select>	
	    </el-form-item>
	    
	    <el-form-item label="选择文件">
	        <div style="display: flex; align-items: center;">
	          <el-button size="small" type="primary" @click="triggerFileInput">点击上传</el-button>
	          <input type="file" ref="fileInput" style="display: none;" accept=".xlsx,.xls,.txt" @change="onFileChange" />
	          <span v-if="selectedFileName" style="margin-left: 10px; color: #606266;">{{ selectedFileName }}</span>
	        </div>
	        <div class="el-upload__tip">请上传Excel文件（.xlsx或.xls格式）或文本文件（.txt格式）</div>
	    </el-form-item>
	</el-form>			
	<!-- 6.2 [放置 span] -->
	<span slot="footer" class="dialog-footer">
		<el-button @click="showImportBox=false">取消</el-button>
		<el-button type="primary" @click="doBatchImport">导入</el-button>
	</span>
</el-dialog>


  </div>
</template>

<script>
import { pickForm } from "@/utils/common.js";
import { getDeptList } from "@/api/dept.js";
import { 
	getUserList, 
	addUser, 
	updateUser,
	deleteUser,
	batchDeleteUser,
	batchImportUser
} from '@/api/user.js'


export default {
  name: "User",
  /*{1} 数据区 */
  data() {
      return {
        //1.搜索框相关数据
        searchForm: {
          account: '',
          roleId: '',
          deptId: ''
        },
        roleList: [
          { label: '总经理', value: 2 },
          { label: '部门主管', value: 3 },
          { label: '部门经理', value: 4 },
          { label: '部门职员', value: 5 }
        ],
        //2.左侧部门树形清单
        deptList: [],
        defaultProps: {
          children: 'children',
          label: 'deptName'
        },

        // 3.用户表格数据
        userList: [],
        curPage: 1,      /* 当前页码 */
        pageSize: 10,    /* 每页记录数 */
        totalCount: 0,   /* 总记录数 */
        selectedUserIds: [], // 选中的用户ID数组
        showImportBox: false, // 是否显示导入对话框
        importRoleId: '', // 导入时选择的角色ID
        selectedFileName: '', // 已选择的文件名

        //4.用户表单数据
        showFormBox: false,
        userForm: {},
        dialogTitle: '添加用户',
        opMode: 'add',
        /* 表单验证规则. */
        userFormRules: {
          account: [
            {required: true, message: '请输入用户帐号', trigger: 'blur'},
            {min: 3, max: 10, message: '帐号长度:3-10', trigger: 'blur'}
          ],
        }
      }     //return
    },

  /*{2}方法区 */
  methods: {
    reloadList(param, page) {
      //1.给当前页赋值
      this.curPage = page;
      getUserList(this.curPage, this.pageSize, param)
        .then(resp => {
          console.log(resp);
          this.userList = resp.data;
          this.totalCount = resp.total;
        })
        .catch(error => {
          //{2}后续补充..
        });
    },
    handleNodeClick(row, node, component) {
      console.log("[DEBUG]NODE_ID:%s", row.id);
      this.searchForm.deptId = row.id;
      let params = pickForm(this.searchForm);
      this.reloadList(params, 1);
    },
    
    // 新增：深度去重部门树结构的函数
    deduplicateDeptTree(deptTree) {
      if (!deptTree || !Array.isArray(deptTree)) return [];
      
      // 使用Map存储已经出现过的部门名称，确保唯一性
      const uniqueDepts = new Map();
      
      const processNode = (node) => {
        // 如果这个部门名称已经存在，就跳过
        if (uniqueDepts.has(node.deptName)) {
          return null;
        }
        
        // 记录这个部门名称已出现
        uniqueDepts.set(node.deptName, true);
        
        // 递归处理子部门
        if (node.children && Array.isArray(node.children)) {
          const uniqueChildren = [];
          for (const child of node.children) {
            const processedChild = processNode(child);
            if (processedChild) {
              uniqueChildren.push(processedChild);
            }
          }
          node.children = uniqueChildren;
        }
        
        return node;
      };
      
      // 处理整个部门树
      const result = [];
      for (const node of deptTree) {
        const processedNode = processNode(node);
        if (processedNode) {
          result.push(processedNode);
        }
      }
      
      return result;
    },



    //3.搜索响应函数
    onSearch() {
      //1.抓取非空搜索表单的数据
      let param = pickForm(this.searchForm);
      //2.重新加载列表
      this.reloadList( param, 1 );
    },

    //4.显示添加对话框
    doShowAddBox() {
      if( !this.searchForm.deptId ){
        this.$message("请先选择部门。");
        return;
      }
      this.opMode = 'add';
      this.userForm = {};
      this.dialogTitle = '添加用户';
      this.showFormBox = true;
    },

    //5.提交表单
    doSaveUser() {
      //1.如果是添加模式
      if ( this.opMode === 'add' ) {
        this.doAddUser();
      } else { //是编辑模式
        this.doUpdateUser();
      }
    },

    doAddUser() {
      //1.填入部门ID
      this.userForm['deptId'] = this.searchForm.deptId;
      //2.调用 addUser() 添加用户
      addUser(this.userForm)
        .then(
          resp => {
            let account = this.userForm.account;
            this.showFormBox = false;
            this.searchForm.roleId = '';
            this.searchForm.account = '';
            this.$message("添加用户【" + account + "】成功。");
            let param = pickForm(this.searchForm);
            //2.重新加载列表
            this.reloadList(param, 1);
        })
        .catch(
          error => {
          /* --待定-- */
        }
      );
    },

    doUpdateUser() {
      //1.填入部门ID
      this.userForm['deptId'] = this.searchForm.deptId;
      //2.调用 updateUser() 更新用户
      updateUser(this.userForm)
        .then(resp => {
          let account = this.userForm.account;
          this.showFormBox = false;
          this.searchForm.roleId = '';
          this.searchForm.account = '';
          this.$message("更新用户【" + account + "】成功。");
          let param = pickForm(this.searchForm);
          //2.重新加载列表
          this.reloadList(param, 1);
        })
        .catch(error => { });
    },


    doDeleteUser() {
      // 已废弃，使用handleDelete
    },
    // 批量删除用户
    doBatchDelete() {
      if (this.selectedUserIds.length === 0) {
        this.$message.warning('请先选择要删除的用户');
        return;
      }
      
      this.$confirm('确定要删除选中的 ' + this.selectedUserIds.length + ' 个用户吗？', '确认删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        batchDeleteUser(this.selectedUserIds)
          .then(resp => {
            this.$message.success('批量删除成功');
            // 重新加载列表
            let param = pickForm(this.searchForm);
            this.reloadList(param, 1);
            // 清空选中状态
            this.selectedUserIds = [];
          })
          .catch(error => {
            this.$message.error('批量删除失败');
            console.error('批量删除用户失败:', error);
          });
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    // 显示批量导入对话框
    doShowImportBox() {
      if (!this.searchForm.deptId) {
        this.$message.warning('请先选择部门');
        return;
      }
      this.showImportBox = true;
      this.importRoleId = '';
    },
    // 处理批量导入
    doBatchImport() {
      const fileInput = this.$refs.fileInput;
      const file = fileInput.files[0];
      
      if (!file) {
        this.$message.warning('请选择要导入的文件');
        return;
      }
      
      // 验证文件格式
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop().toLowerCase();
      
      if (fileExtension !== 'xlsx' && fileExtension !== 'xls' && fileExtension !== 'txt') {
        this.$message.warning('请上传Excel文件(xlsx或xls)或文本文件(txt格式)');
        return;
      }
      
      if (!this.importRoleId) {
        this.$message.warning('请选择角色');
        return;
      }
      
      this.$confirm('确定要导入用户数据吗？', '确认导入', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
        batchImportUser(file, this.importRoleId)
          .then(resp => {
            this.$message.success(resp.message || '导入成功');
            this.showImportBox = false;
            // 清空文件输入
            fileInput.value = '';
            this.selectedFileName = '';
            // 重新加载列表
            let param = pickForm(this.searchForm);
            this.reloadList(param, 1);
          })
          .catch(error => {
            this.$message.error('导入失败');
            console.error('批量导入用户失败:', error);
          });
      }).catch(() => {
        this.$message.info('已取消导入');
      });
    },
    // 触发文件选择对话框
    triggerFileInput() {
      this.$refs.fileInput.click();
    },
    // 监听文件选择变化
    onFileChange() {
      const fileInput = this.$refs.fileInput;
      if (fileInput.files && fileInput.files[0]) {
        this.selectedFileName = fileInput.files[0].name;
      } else {
        this.selectedFileName = '';
      }
    },
    // 处理表格选中状态变化
    handleSelectionChange(selection) {
      this.selectedUserIds = selection.map(item => item.id);
    },

    /*9.分页按钮触发函数*/
    reloadPage( newPage ) {
      //1.抓取非空搜索表单的数据
      let param = pickForm(this.searchForm);
      //2.重新加载列表
      this.reloadList( param, newPage );
    },

    /*10.编辑按钮点击之后触发函数*/
    handleEdit( index, user ) {
      if (!this.searchForm.deptId) {
        this.$message("请选择部门。");
        return;
      }
      this.userForm = pickForm(user);
      this.opMode = 'edit'; //编辑模式
      this.dialogTitle = "编辑用户";
      this.showFormBox = true;
    },

    // 删除单个用户
    handleDelete(index, user) {
      this.$confirm('确定要删除用户【' + user.account + '】吗？', '确认删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        deleteUser(user.id)
          .then(resp => {
            this.$message.success('删除成功');
            // 重新加载列表
            let param = pickForm(this.searchForm);
            this.reloadList(param, 1);
          })
          .catch(error => {
            this.$message.error('删除失败');
            console.error('删除用户失败:', error);
          });
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    handleClose() {},
    handleCloseImport() {
      // 清空文件输入
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = '';
      }
    },
    onClose() {
      console.log("onClose()..");
    }
  },

  /*{3}生命周期方法*/
  created() {
    //1.获取部门的列表。
    getDeptList()
    .then( resp=>{
      console.log('原始部门列表数据:', JSON.stringify(resp.data)); // 添加调试日志，查看部门列表数据结构
      
      let processedData = resp.data;
      if (resp.data && resp.data.length > 0) {
        console.log('部门列表长度:', resp.data.length);
        console.log('第一个部门节点:', JSON.stringify(resp.data[0]));
        
        // 1. 首先只保留第一个顶级部门树
        processedData = [resp.data[0]];
        
        // 2. 然后应用深度去重函数，确保每个部门名称只出现一次
        processedData = this.deduplicateDeptTree(processedData);
        
        console.log('处理后的部门列表数据:', JSON.stringify(processedData));
      }
      
      this.deptList = processedData;
    })
    .catch( error=>{ 
      console.error('获取部门列表失败:', error);
    } );
  }
}</script>

<style>
span.el-tree-node__label {
  font-size: 17px;
}
</style>