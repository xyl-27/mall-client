<template>
  <div>
    <!-- 页签栏 -->
    <el-tabs type="border-card">
      <el-tab-pane>
        <span slot="label"><i class="el-icon-date"></i>部门列表</span>
      </el-tab-pane>
    </el-tabs>

    <el-row :gutter="24">
      <!-- 左侧部门树形列表 -->
      <el-col :span="5">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>请选择部门</span>
          </div>
          <el-tree
            :data="deptList"
            :props="defaultProps"
            default-expand-all
            @node-click="handleNodeClick"
            node-key="id"
            :expand-on-click-node="false">
            <span slot-scope="{ node, data }">
              <div class="tree-node-wrapper">
                <div class="tree-node-label-container">
                  <span>{{ node.label }}</span>
                  <!-- 部门描述不再在树形结构中显示，仅在编辑框中显示 -->
                  <span v-if="false" class="tree-node-description">({{ data.dept_desc || data.deptDesc || data.description }})</span>
                </div>
                <span class="tree-actions">
                  <el-button 
                    v-if="!data.isFourthLevel && !isProcessing"
                    size="mini" 
                    type="text" 
                    @click.stop="handleAddSubDept(data)"
                    title="添加子部门">
                    添加子部门
                  </el-button>
                  <el-button 
                    v-if="!isProcessing"
                    size="mini" 
                    type="text" 
                    @click.stop="handleDelete(data)"
                    title="删除">
                    删除
                  </el-button>
                </span>
              </div>
            </span>
          </el-tree>
        </el-card>
      </el-col>

      <!-- 右侧操作区 -->
      <el-col :span="19">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>{{ currentDept ? formTitle : '请选择要操作的部门' }}</span>
          </div>

          <div v-if="currentDept">
            <el-form :model="deptForm" :rules="deptFormRules" ref="deptFormRef" label-width="100px">
              <el-form-item label="部门名称" prop="deptName" style="margin-top:5px;">
                <el-input v-model="deptForm.deptName" placeholder="请输入部门名称"></el-input>
              </el-form-item>
              <el-form-item label="父节点ID" prop="parentId" style="margin-top:5px;">
                <el-input v-model="deptForm.parentId" readonly></el-input>
              </el-form-item>
              <el-form-item label="部门描述" prop="deptDesc" style="margin-top:5px;">
          <el-input v-model="deptForm.deptDesc" type="textarea" placeholder="请输入部门描述"></el-input>
        </el-form-item>
            </el-form>

            <div style="margin-top:20px;">
              <el-button 
                type="primary" 
                @click="handleSubmit"
                :disabled="isProcessing || (opType === 'add' && currentDept.isFourthLevel)">
                {{btnText}}
              </el-button>
            </div>
          </div>

          <div v-else>
            <p style="text-align:center; color:#999; padding:20px;">请从左侧选择一个部门</p>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getDeptList, addDept, updateDept, deleteDept, checkHasSubDept } from '@/api/dept.js'

export default {
  name: "Dept",
  data() {
    return {
      deptList: [],
      defaultProps: {
        children: 'children',
        label: 'deptName'
      },
      currentDept: null,
      deptForm: {
        id: '',
        deptName: '',
        parentId: '',
        deptDesc: ''
      },
      deptFormRules: {
        deptName: [
          { required: true, message: '请输入部门名称', trigger: 'blur' },
          { min: 2, max: 20, message: '部门名称长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        deptDesc: [
          { max: 200, message: '部门描述不能超过200个字符', trigger: 'blur' }
        ]
      },
      opType: '',
      formTitle: '',
      btnText: '',
      isProcessing: false
    }
  },
  methods: {
    loadDeptList() {
      getDeptList()
        .then(resp => {
          console.log('原始部门数据:', resp.data);
          if (resp.data && Array.isArray(resp.data)) {
            this.deptList = this.processDeptData(resp.data);
            console.log('处理后的部门数据:', this.deptList);
            // 添加更详细的调试信息，查看处理后的第一个部门项完整数据
            if (this.deptList && this.deptList.length > 0) {
              console.log('第一个部门项完整数据:', JSON.stringify(this.deptList[0], null, 2));
              console.log('第一个部门项的deptDesc:', this.deptList[0].deptDesc);
              console.log('第一个部门项的description:', this.deptList[0].description);
              console.log('第一个部门项的dept_desc:', this.deptList[0].dept_desc);
              // 添加额外的调试信息，检查所有部门项的dept_desc字段
              const hasDeptDesc = this.deptList.some(item => item.dept_desc && item.dept_desc.trim() !== '');
              console.log('是否有部门包含dept_desc:', hasDeptDesc);
              if (hasDeptDesc) {
                const deptWithDesc = this.deptList.find(item => item.dept_desc && item.dept_desc.trim() !== '');
                console.log('包含dept_desc的部门示例:', deptWithDesc.deptName, ':', deptWithDesc.dept_desc);
              }
            }
          } else {
            this.deptList = [];
            console.log('无部门数据');
          }
        })
        .catch(error => {
          console.error('加载部门列表失败:', error);
          this.$message.error('加载部门列表失败，请稍后重试');
        })
    },
    
    processDeptData(deptData, level = 1) {
      if (!deptData || !Array.isArray(deptData)) return [];
      
      return deptData.map(item => {
        console.log('处理单个部门项:', item);
        console.log('部门描述字段检查 - dept_desc:', item.dept_desc, 'description:', item.description);
        
        // 优先使用dept_desc字段
        const deptDesc = item.dept_desc || item.description || '';
        
        // 解构并重写所有必要的属性，避免扩展运算符可能带来的问题
        const { id, deptName, parentId, children, ...otherProps } = item;
        
        const processedItem = {
          id: id,
          deptName: deptName,
          parentId: parentId || '',
          dept_desc: item.dept_desc, // 保留原始的dept_desc字段
          deptDesc: deptDesc,        // 用于向后兼容的deptDesc字段
          description: deptDesc,     // 用于向后兼容的description字段
          level: level,
          isFourthLevel: level >= 4,
          ...otherProps
        };
        
        if (item.children && Array.isArray(item.children) && level < 4) {
          processedItem.children = this.processDeptData(item.children, level + 1);
        } else {
          processedItem.children = [];
        }
        
        return processedItem;
      });
    },
    
    handleNodeClick(data) {
      console.log('点击的部门数据:', data);
      this.currentDept = data;
      this.opType = 'edit';
      this.btnText = '保存修改';
      this.formTitle = '编辑部门';
      
      this.deptForm = {
        id: data.id,
        deptName: data.deptName,
        parentId: data.parentId || '',
        deptDesc: data.dept_desc || data.deptDesc || data.description || ''
      };
      console.log('填充表单后的数据:', this.deptForm);
    },
    
    handleAddSubDept(data) {
      this.currentDept = data;
      this.opType = 'add';
      this.btnText = '确认新增';
      this.formTitle = '添加子部门到【' + data.deptName + '】';
      
      this.deptForm = {
        id: '',
        deptName: '',
        parentId: data.id,
        deptDesc: ''
      };
    },
    
    handleDelete(data) {
      this.$confirm('确定要删除该部门吗？', '删除确认', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.isProcessing = true;
        
        checkHasSubDept(data.id)
          .then(resp => {
            if (resp.data && resp.data.hasSubDept) {
              this.$message.error('该部门下有子部门，无法删除');
              this.isProcessing = false;
              return;
            }
            
            deleteDept(data.id)
              .then(resp => {
                this.isProcessing = false;
                this.$message.success('删除部门【' + data.deptName + '】成功');
                this.loadDeptList();
                this.currentDept = null;
                this.opType = '';
              })
              .catch(error => {
                this.isProcessing = false;
                console.error('删除部门失败:', error);
                this.$message.error('删除部门失败，请稍后重试');
              });
          })
          .catch(error => {
            this.isProcessing = false;
            console.error('检查子部门失败:', error);
            this.$message.error('操作失败，请稍后重试');
          });
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    
    handleSubmit() {
      this.$refs.deptFormRef.validate((valid) => {
        if (valid) {
          if (this.opType === 'add' && this.currentDept.isFourthLevel) {
            this.$message.error('部门最多只能有四级，不能再添加子部门');
            return;
          }
          
          this.isProcessing = true;
          
          if (this.opType === 'add') {
            addDept(this.deptForm)
              .then(resp => {
                this.isProcessing = false;
                this.$message.success('添加部门【' + this.deptForm.deptName + '】成功');
                this.loadDeptList();
                this.currentDept = null;
                this.opType = '';
              })
              .catch(error => {
                this.isProcessing = false;
                console.error('添加部门失败:', error);
                this.$message.error('添加部门失败，请稍后重试');
              });
          } else {
            updateDept(this.deptForm)
              .then(resp => {
                this.isProcessing = false;
                this.$message.success('编辑部门【' + this.deptForm.deptName + '】成功');
                this.loadDeptList();
                this.currentDept = null;
                this.opType = '';
              })
              .catch(error => {
                this.isProcessing = false;
                console.error('编辑部门失败:', error);
                this.$message.error('编辑部门失败，请稍后重试');
              });
          }
        }
      });
    }
  },
  created() {
    this.loadDeptList();
  }
}
</script>

<style scoped>
.el-tree-node__content {
  overflow: visible !important;
  height: auto;
  line-height: 28px;
  padding: 2px 0;
  display: flex;
  align-items: center;
  width: 100%;
}

.el-tree-node__expand-icon {
  margin-right: 5px;
  flex-shrink: 0;
}

.el-tree {
  width: 100%;
  overflow-x: visible;
}

.tree-node-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.tree-node-description {
  color: #999;
  font-size: 12px;
  margin-left: 8px;
}

.tree-node-label-container {
  flex: 1;
  min-width: 0;
}

span.el-tree-node__label {
  font-size: 17px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

.tree-actions {
  display: inline-block;
  flex-shrink: 0;
  margin-left: 8px;
}

.tree-actions .el-button {
  font-size: 12px;
  padding: 0;
  height: auto;
  min-width: auto;
  border: none;
  background: transparent;
  color: #409eff;
}

.tree-actions .el-button:hover {
  color: #66b1ff;
  background-color: transparent;
}

.tree-actions .el-button + .el-button {
  margin-left: 8px;
}

.tree-actions .el-button span {
  font-size: 11px;
  color: orange;
  display: inline-block;
}
</style>