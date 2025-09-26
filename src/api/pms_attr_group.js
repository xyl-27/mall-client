import service from '@/network/request.js'

// 获取属性分组列表
export function getAttrGroupList(page, limit, params = {}) {
  return service({
    url: `/AttrGroup/list/${page}/${limit}`,
    method: 'post',
    data: params
  })
}

// 添加属性分组
export function addAttrGroup(attrGroup) {
  return service({
    url: '/AttrGroup/addAttrGroup',
    method: 'post',
    data: attrGroup
  })
}

// 更新属性分组
export function updateAttrGroup(attrGroup) {
  return service({
    url: '/AttrGroup/updateAttrGroup',
    method: 'post',
    data: attrGroup
  })
}

// 删除属性分组
export function deleteAttrGroup(id) {
  return service({
    url: `/AttrGroup/deleteAttrGroup/${id}`,
    method: 'delete'
  })
}