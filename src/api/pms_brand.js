import service from '@/network/request.js'

/*
    {1}list [获取列表]
    @PostMapping(value="/list/{page}/{limit}")
    R list(
        @PathVariable("page")Integer page,
        @PathVariable("limit")Integer limit,
        @RequestBody Map data );
*/
export function list(page, limit, param) {
  return service({
    url: `/Brand/list/${page}/${limit}`,
    method: "POST",
    data: param
  });
}

/*
    {2}addBrand [添加品牌]
    @PostMapping(value="addBrand")
    R addBrand(@RequestBody Brand);
*/
export function addBrand( brand ) {
  return service({
    url: `/Brand/addBrand`,
    method: "POST",
    data: brand
  });
}

/*
    {3}updateBrand [更新品牌]
    @PutMapping(value="updateBrand")
    R updateBrand(@RequestBody Brand)
*/
export function updateBrand( brand ) {
  return service({
    url: `/Brand/updateBrand`,
    method: "PUT",
    data: brand
  });
}

/*
    @PostMapping("/upload")
    R upload(
        @RequestParam("file") MultipartFile,
        @RequestParam("userId") userId )
*/
export function uploadFile(FD) {
  return service({
    url: '/Brand/upload',
    method: "POST",
    data: FD
  });
}



/*
    1.listByCategory 方法
    功能描述：获取品牌清单【包含了关联状态量】
    映射地址：/Brand/listByCategory/{page}/{limit}
    @PostMapping("/listByCategory/{page}/{limit}") 【POST请求】
    public R listByCategory(
        @PathVariable("page")Integer page,
        @PathVariable("limit")Integer limit,
        @RequestBody Map data ); 【RequestBody 绑参】
*/
export function listByCategory( page, limit, param ){
  return service({
    url: `/Brand/listByCategory/${page}/${limit}`,
    method: "POST",
    data: param
  });
}

/*
    {5} deleteBrand方法
    @DeleteMapping("/deleteBrand/{id}")【DELETE】
    R deleteBrand(@PathVariable("id")Integer id)
*/
export function deleteBrand(id){
    return service({
        url: `/Brand/deleteBrand/${id}`,
        method: 'DELETE'
    });
}

