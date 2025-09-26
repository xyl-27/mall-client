import service from '@/network/request.js'

/*
    1.getCategoryList
    功能：获取类别树形清单
    @GetMapping("/list") 【GET请求】
    R list( 无参数 );
    测试地址: http://localhost:8090/mall-sys/Category/list
*/
export function getCategoryList(){
  return service({
    url: "/Category/list",
    method: 'GET'
  });
}


/*
    2.addCategory 【API名称】
    功能简介：添加子类别
    映射地址：/Category/addCategory
    @PostMapping("/addCategory") 【POST请求】
    R addCategory( @RequestBody Category ); 【RequestBody绑参】
*/
export function addCategory( category ){
  return service({
    url: "/Category/addCategory",
    method: 'POST',
    data: category
  });
}

/*
    3.updateCategory【API名称】
    功能：更新类别
    映射地址: /Category/updateCategory
    @PutMapping("/updateCategory")【PUT请求】
    R updateCategory(@RequestBody Category)【RequestBody绑参】
*/
export function updateCategory( category ) {
  return service({
    url: "/Category/updateCategory",
    method: 'PUT',
    data: category
  });
}

/*
    4.associateBrand【API名称】
    功能简介：关联类别数据
    映射地址: /Category/associateBrand
    @PostMapping("/associateBrand")【POST请求】
    R associateBrand(@RequestBody CategoryBrandVO)【RequestBody绑参】
*/
export function associateBrand( cbVO ) {
  return service({
    url: "/Category/associateBrand",
    method: 'POST',
    data: cbVO  //<==参数转入 【对标后端 RequestBody】
  });
}

export function getPids( id ){
  return service({
    url: `/Category/getPids/${id}`,
    method: 'get'
  });
}

/*
    5.deleteCategory【API名称】
    功能：删除类别
    映射地址: /Category/deleteCategory/{id}
    @DeleteMapping("/deleteCategory/{id}")【DELETE请求】
    R deleteCategory(@PathVariable("id") Integer categoryId)【PathVariable绑参】
*/
export function deleteCategory( categoryId ) {
  return service({
    url: `/Category/deleteCategory/${categoryId}`,
    method: 'DELETE'
  });
}