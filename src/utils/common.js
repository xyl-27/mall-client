// 过滤表单参数，移除空值

export function pickForm(form) {
  let keys = Object.keys(form);
  let param = {};
  keys.forEach(
    (K) => {
      let V = form[K];
      if (V && V !== '') {
        param[K] = V;
      }
    }
  );
  return param;
}

// 从表单中提取指定字段

export function pickData(_flds, _form){
  var obj = {};
  _flds.forEach(
    (key) => {
      if (_form[key]) {
        obj[key] = _form[key];
      }
    }
  );
  return obj;
}

// 处理属性值，将数组转换为分号分隔的字符串
export function getArrayVal(_val) {
  if (_val instanceof Array) {
    console.log("{TRACE}此为多值:");
    return _val.join("; ");
  } else {
    console.log("{TRACE}此为单值:");
    return _val;
  }
}

export function formatDate( date ){
	if( date ){
		date = date.replace(/T/g, " ");
		date = date.replace(/(\..+)/g, "");
		return date;
	}	
	return "";
}

export function numToBool(form, KEY){
	let V = form[ KEY ];
	let ret = ( V==1 ) ? true : false;
	form[ KEY ] = ret;
}

export function boolToNum(form, KEY){
	let V = form[ KEY ];
	form[ KEY ] = (V) ? true : false;
}