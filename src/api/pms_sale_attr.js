// 销售属性相关API接口
import service from '@/network/request.js'

// 注意：baseURL已经包含了/mall-sys，这里不需要再添加前缀

export function getSaleAttrList( page, limit, param ){
  return service({
    url: '/SaleAttr/list/' + page + '/' + limit,
    method: 'post',
    data: param
  });
}

export function addSaleAttr( param ){
  console.log('addSaleAttr请求参数:', param);
  console.log('请求URL:', '/SaleAttr/addSaleAttr');
  return service({
    url: '/SaleAttr/addSaleAttr',
    method: 'post',
    data: param
  });
}

export function updateSaleAttr( saleAttr ) {
  return service({
    url: '/SaleAttr/updateSaleAttr',
    method: 'PUT',
    data: saleAttr
  });
}

export function deleteSaleAttr( id ) {
  return service({
    url: '/SaleAttr/deleteSaleAttr/' + id,
    method: 'DELETE'
  });
}