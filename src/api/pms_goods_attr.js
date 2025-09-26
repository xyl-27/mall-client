import service from '@/network/request'

// 注意：baseURL已经包含了/mall-sys，这里不需要再添加前缀
export function getGoodsAttrList( page, limit, param ){
	return service(
		{
			url: "/GoodsAttr/list/"+ page +"/"+ limit,
			method: "post",
			data: param
		}	
	);
}

export function addGoodsAttr( param ){
	console.log('addGoodsAttr请求参数:', param);
	console.log('请求URL:', "/GoodsAttr/addGoodsAttr");
	return service(
		{
			url: "/GoodsAttr/addGoodsAttr",
			method: "post",
		data: param
		}
	);
}

/*
    updateGoodsAttr [更新商品属性]
    @PutMapping(value="/GoodsAttr/update/")
    R updateGoodsAttr(@RequestBody GoodsAttr);
*/
export function updateGoodsAttr( goodsAttr ) {
  return service({
    url: "/GoodsAttr/updateGoodsAttr",
    method: "PUT",
    data: goodsAttr
  });
}

/*
    deleteGoodsAttr [删除商品属性]
    @DeleteMapping(value="/GoodsAttr/delete/{id}")
    R deleteGoodsAttr(@PathVariable("id") Long id);
*/
export function deleteGoodsAttr( id ) {
  return service({
    url: "/GoodsAttr/deleteGoodsAttr/" + id,
    method: "DELETE"
  });
}


