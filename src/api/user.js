import service from '@/network/request.js'

export function getUserList(page, limit, param) {
  return service({
    url: `/User/list/${page}/${limit}`,
    method: "POST",
    data: param
    });
}


//2.addUser [添加用户]
export function addUser(user){
  let roleId = user.roleId;
  return service({
    url: `/User/addUser/${roleId}`,
    method: "POST",
    data: user
  });
}

//3.updateUser [更新用户]
export function updateUser(user){
  let roleId = user.roleId;
  return service({
    url: `/User/updateUser/${roleId}`,
    method: "PUT",
    data: user
  });
}

//4.deleteUser [删除用户]
export function deleteUser(id){
  return service({
    url: `/User/deleteUser/${id}`,
    method: "DELETE"
  });
}

//5.batchDeleteUser [批量删除用户]
export function batchDeleteUser(ids){
  return service({
    url: "/User/batchDelete",
    method: "DELETE",
    data: ids
  });
}

//6.batchImportUser [批量导入用户]
export function batchImportUser(file, roleId){
  const formData = new FormData();
  formData.append('file', file);
  formData.append('roleId', roleId);
  
  return service({
    url: '/User/batchImport',
    method: 'POST',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
