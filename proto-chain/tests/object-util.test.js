//const { newConstructor,
   //newObject1,
   //createWithPrototypeOnly,
   //newObject 
//} = require('../object-util.js');

import {test, expect } from 'vitest';

import  { newConstructor,
   newObject1,
   createWithPrototypeOnly,
   newObject 
} from '../src/object-util.js';


test('利用 newConstructor 创建了"李火旺“对象', () => {
   const newPerson = newConstructor(
      function (name) {
         const p = {};
         p.name = name;
         return p;
      },
      {
         introduce: function (me) {
            return `大家好，我是${me.name}`;
         },
         nationality: '中国'
      }
   )
   const result = newPerson('李火旺');
   expect(result.name).toBe('李火旺');
   expect(result.introduce()).toBe('大家好，我是李火旺');
})

test('利用 newConstructor 创建了"大老虎"对象', () => {
   const newAnimal = newConstructor(
      function (name) {
         const a = {};
         a.name = name;
         return a;
      }, {
      roar: function (me) {
         return `${me.name}嗷嗷叫`;
      }
   }
   )

   const result = newAnimal('大老虎');
   expect(result.roar()).toBe('大老虎嗷嗷叫');
})

/* 上面的代码有重复的模式：
 * x = {}
 * ... 为对象的属性赋值
 * return x;
 * 一来重复，而来增加了出错的可能，例如忘记 return x;
 * 
 * 改进：将重复的部分抽取成公共的工具方法 newObject(constructor, propertie)
 *      其中， constructor 不再负责创建对象，而是只对对象进行属性赋值
 */
test('利用 newObject 创建了"李火旺“对象', () => {
   function Person(me, name) {
      me.name = name;
   }

   const prototype = {
      introduce: function (me) {
         return `大家好，我是${me.name}`;
      },
      nationality: '中国'
   }

   const result = newObject1(Person, prototype, '李火旺');
   expect(result.name).toBe('李火旺');
   expect(result.introduce()).toBe('大家好，我是李火旺');
})

test('创建 Person 的子类 Student', () => {
   function Person(me, name) {
      me.name = name;
   }
   const personPrototype = {
      introduce: function (me) {
         return `大家好，我是${me.name}`;
      },
      nationality: '中国'
   }
   function Student(me, name, grade) {
      Person(me, name);
      me.grade = grade;
   }

   const studentPrototype = {
      __myProto__: personPrototype,
      doHomework: function (me, subject) {
         return `我是${me.grade}的${me.name}，正在做${subject}作业`;
      }
   }

   const result = newObject1(Student, studentPrototype, '高志坚', '一年级');
   expect(result.name).toBe('高志坚');
   expect(result.introduce()).toBe('大家好，我是高志坚');
   expect(result.doHomework('语文')).toBe('我是一年级的高志坚，正在做语文作业');

})

// 上面的方式中，原型和构造函数分别定义，不够内聚，由于函数也是对象，可以将原型作为构造函数的属性。
test('将原型作为构造函数的属性', () => {
   function Person(me, name) {
      me.name = name;
   }

   Person.instancePrototype = {
      introduce: function (me) {
         return `大家好，我是${me.name}`;
      },
      nationality: '中国'
   }

   function Student(me, name, grade) {
      Person(me, name);
      me.grade = grade;
   }
   
   Student.instancePrototype = createWithPrototypeOnly(Person.instancePrototype);
   Student.instancePrototype.doHomework = function (me, subject) {
      return `我是${me.grade}的${me.name}，正在做${subject}作业`;
   }
   const result = newObject(Student, '杨娜', '二年级');
   expect(result.name).toBe('杨娜');
   expect(result.doHomework('语文')).toBe('我是二年级的杨娜，正在做语文作业');
   expect(result.introduce()).toBe('大家好，我是杨娜');
   expect(result.nationality).toBe('中国');
   

})
