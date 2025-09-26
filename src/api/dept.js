import service from '@/network/request.js'

/*
  固定参数：
  {1}url: URI地址
  {2}method: 请求方式
  {3}data: RequestBody绑参数据
*/
// 1. 获取部门列表（树形结构）
export function getDeptList() {
  return service({
    url: "/Dept/list",
    method: "GET"
  });
}

// 2. 添加部门
export function addDept(dept) {
  return service({
    url: "/Dept/addDept",
    method: "POST",
    data: dept
  });
}

// 3. 更新部门
export function updateDept(dept) {
  return service({
    url: "/Dept/updateDept",
    method: "PUT",
    data: dept
  });
}

// 4. 获取部门详情
export function getDept(id) {
  return service({
    url: "/Dept/getDept/" + id,
    method: "GET"
  });
}

// 5. 删除部门
export function deleteDept(id) {
  return service({
    url: "/Dept/deleteDept/" + id,
    method: "DELETE"
  });
}

// 6. 检查部门是否有子部门
export function checkHasSubDept(id) {
  return service({
    url: "/Dept/checkHasSubDept/" + id,
    method: "GET"
  });
}

// 7. 检查部门是否为4级部门
export function checkIsFourthLevelDept(id) {
  return service({
    url: "/Dept/checkIsFourthLevelDept/" + id,
    method: "GET"
  });
}