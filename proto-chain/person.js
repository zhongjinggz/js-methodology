'use strict';
// 首先创建一个叫做“李火旺”的对象。
// 假设还没有发明 ‘this’， 这里引入了一个闭包（liHuowang）来表示对象本身
function newLiHuowang() {
    const liHuowang = {};
    liHuowang.name = '李火旺';
    liHuowang.introduce = function () {
        return '大家好，我是' + liHuowang.name;
    }
    return liHuowang;
}

// 然后再创建一个叫做“李娜”的对象。第一个想法就是“拷贝粘贴”上个函数。
function newLiNa() {
    const liNa = {};
    liNa.name = '李娜';
    liNa.introduce = function () {
        return '大家好，我是' + liNa.name;
    }
    return liNa;
}

// 前面的代码，有“重复代码”的坏味道。通过提炼函数来抽取公共代码。
function newPerson1(name) {
    const person = {};
    person.name = name;
    person.introduce = function () {
        return '大家好，我是' + name;
    }
    return person;
}

// 这是，不仅提炼了重复代码，还提炼了“Person”类的抽象。但是 introduce() 方法的实现，
// 虽然在代码角度没有重复，但在运行时，会占用双倍内存。为了解决这个问题，可以将这个方法做成共享的。
function introduce_(me) {
    return '大家好，我是' + me.name;
}
function newPerson2(name) {
    const person = {};
    person.name = name;
    person.introduce = function () {
        return introduce_(person);
    }
    person.whichIntroduce = introduce_;
    return person;
}

// 将方法和构造器整合起来，通过匿名方法返回构造器
// const newPerson = (function () {
//     function introduce_(me) {
//         return '大家好，我是' + me.name;
//     }
//     return function (name) {
//         const person = {};
//         person.name = name;
//         person.introduce = introduce_;
//         return person;
//     }
// })();

// function doHomework_(me) {
//     return me.introduce(me) + ', 正在做作业';
// }

// function newStudent(name) {
//     const student = newPerson(name);
//     student.doHomework = doHomework_;
//     return student;
// }

module.exports = {newLiHuowang, 
    newLiNa , 
    newPerson1,
    newPerson2
};