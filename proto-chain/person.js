'use strict';
// 首先创建一个叫做“李火旺”的对象。
function newLiHuowang() {
    const liHuowang = {};
    liHuowang.name = '李火旺';
    liHuowang.introduce = function () {
        return '大家好，我是' + this.name;
    }
    return liHuowang;
}

// 然后再创建一个叫做“李娜”的对象。第一个想法就是“拷贝粘贴”上个函数。
function newLiNa() {
    const liNana = {};
    liNana.name = '李娜';
    liNana.introduce = function () {
        return '大家好，我是' + this.name;
    }
    return liNana;
}


module.exports = {newLiHuowang, newLiNa };