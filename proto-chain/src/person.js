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

// 前面的代码，有“重复代码”的坏味道。通过提炼函数来抽取公共代码。这个公共函数，隐含了Person“类”的概念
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

// 我希望能够修改 introduce() 方法的实现后，能够影响所有对象实例。上面的方法无法做到。
// 这时需要引入新的间接对象。这个对象表示了“人”这个类的原初型，简称”“原型”（prototype）
// 简写为 __myProto__ (javascript 中有一个 __proto__, 为了避免冲突，这里命名为 __myProto__)
const personPrototype = {
    introduce(me) {
        return '大家好，我是' + me.name;
    }
};
function newPerson3(name) {
    const person = {};
    person.name = name;
    person.__myProto__ = personPrototype;
    person.introduce = function () {
        return person.__myProto__.introduce(person);
    }
    return person;
}

// 假如对象有很多方法，每个都要套一个壳，过于繁琐。可以使用代理进行包装，上溯原型
// 用 Proxy 包装 person，拦截对任何方法都调用
const personPrototype4 = {
    introduce(me) {
        return '大家好，我是' + me.name;
    },
    nationality: '中国'
};
function newPerson4(name) {
    const person = {};
    person.name = name;
    person.__myProto__ = personPrototype4;

    const proxy = new Proxy(person, {
        get(obj, name, receiver) {
            const value = Reflect.get(obj, name, receiver);
            if (value === undefined) {
                const prop = obj.__myProto__[name];
                if (prop !== undefined) {
                    if (typeof prop === 'function') {
                        return function (...args) {
                            return prop(obj, args);
                        }
                    } else {
                        return prop;
                    }
                } else {
                    return undefined;
                }
            } else if (typeof value === 'function') {
                return function (...args) {
                    return value(obj, args);
                }
            }
            return value;
        }

    })

    return proxy;
}

const animalPrototype = {
    roar(me) {
        return me.name + '嗷嗷叫';
    },
};
function newAnimal(name) {
    const animal = {};
    animal.name = name;
    animal.__myProto__ = animalPrototype;

    const proxy = new Proxy(animal, {
        get(obj, name, receiver) {
            const value = Reflect.get(obj, name, receiver);
            if (value === undefined) {
                const prop = obj.__myProto__[name];
                if (prop !== undefined) {
                    if (typeof prop === 'function') {
                        return function (...args) {
                            return prop(obj, args);
                        }
                    } else {
                        return prop;
                    }
                } else {
                    return undefined;
                }
            } else if (typeof value === 'function') {
                return function (...args) {
                    return value(obj, args);
                }
            }
            return value;
        }

    })

    return proxy;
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

//module.exports = {
    //newLiHuowang,
    //newLiNa,
    //newPerson1,
    //newPerson2,
    //newPerson3,
    //newPerson4,
    //newAnimal 
//};
export {
    newLiHuowang,
    newLiNa,
    newPerson1,
    newPerson2,
    newPerson3,
    newPerson4,
    newAnimal 
}
