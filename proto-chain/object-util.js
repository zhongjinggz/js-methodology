'use strict';

// 能够创建构造器的函数
// function newConstructor(initializer, prototype) {
//     const constructor = function (...args) {
//         const obj = initializer(...args);
//         obj.__myProto__ = prototype;
//         proxy = new Proxy(obj, {
//             get(obj, name, receiver) {
//                 const value = Reflect.get(obj, name, receiver);
//                 if (value === undefined) {
//                     const prop = obj.__myProto__[name];
//                     if (prop !== undefined) {
//                         if (typeof prop === 'function') {
//                             return function (...args) {
//                                 return prop(obj, args);
//                             }
//                         } else {
//                             return prop;
//                         }
//                     } else {
//                         return undefined;
//                     }
//                 } else if (typeof value === 'function') {
//                     return function (...args) {
//                         return value(obj, args);
//                     }
//                 } else {
//                     return value;
//                 }   
//             }
//         })
//         return proxy;
//     }
//     return constructor;
// }

// 上面的方法有“复杂代码”的坏味道，下面用提炼函数来重构
function delegateToPrototype(target, prototype, propName) {
    if (prototype === undefined || prototype === null) {
        return undefined;
    }

    const prop = prototype[propName];
    if (prop !== undefined) {
        if (typeof prop === 'function') {
            return function (...args) {
                return prop(target, ...args);
            }
        } else {
            return prop;
        }
    } else {
        return delegateToPrototype(target, prototype.__myProto__, propName);
    }
}

const handler = {
    get(obj, name, receiver) {
        const value = Reflect.get(obj, name, receiver);
        if (value === undefined) {
            return delegateToPrototype(obj, obj.__myProto__, name);
        } else if (typeof value === 'function') {
            return function (...args) {
                return value(obj, ...args);
            }
        } else {
            return value;
        }
    }
};

function newConstructor(initializer, prototype) {
    const constructor = function (...args) {
        const obj = initializer(...args);
        obj.__myProto__ = prototype;
        const proxy = new Proxy(obj, handler)
        return proxy;
    }
    return constructor;
}


// 基于构造函数和原型，创建对象
function newObject1(constructor, prototype, ...args) {
    const theObject = {};
    constructor(theObject, ...args);
    theObject.__myProto__ = prototype;
    return new Proxy(theObject, handler);
}

function createWithPrototypeOnly(prototype) {
    if (prototype == null) {
        throw new Error('prototype 不能为 null 或 undefined！');
    }

    return {
        __myProto__: prototype
    }
}

function newObject(constructor, ...args) {
    const theObject = createWithPrototypeOnly(constructor.instancePrototype);
    constructor(theObject, ...args);
    const result = new Proxy(theObject, handler);
    return result;
}

//module.exports = {
    //newConstructor,
    //newObject1,
    //createWithPrototypeOnly,
    //newObject
//};
export  {
    newConstructor,
    newObject1,
    createWithPrototypeOnly,
    newObject
}
