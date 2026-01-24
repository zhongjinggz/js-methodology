'use strict';

function newConstructor(initializer, prototype) {
    const constructor = function (...args) {
        const obj = initializer(...args);
        obj.__myProto__ = prototype;
        proxy = new Proxy(obj, {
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
                } else {
                    return value;
                }   
            }
        })
        return proxy;
    }
    return constructor;
}

module.exports = {
    newConstructor 
};