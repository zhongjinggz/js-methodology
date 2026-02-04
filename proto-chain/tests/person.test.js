//const { newLiHuowang,
   //newLiNa,
   //newPerson1,
   //newPerson2,
   ////newPerson3,
   //newPerson4,
   //newAnimal 
//} = require('../person.js');

import {test, expect } from 'vitest';

import { newLiHuowang,
   newLiNa,
   newPerson1,
   newPerson2,
   newPerson3,
   newPerson4,
   newAnimal 
} from '../src/person.js';

test('创建了"李火旺“对象', () => {
   const result = newLiHuowang();
   expect(result.name).toBe('李火旺');
   expect(result.introduce()).toBe('大家好，我是李火旺');
})

test('创建了"李娜"对象', () => {
   const result = newLiNa();
   expect(result.name).toBe('李娜');
   expect(result.introduce()).toBe('大家好，我是李娜');
})

test('通过 newPerson1() 创建‘高志坚"对象"', () => {
   const p1 = newPerson1('高志坚');
   expect(p1.name).toBe('高志坚');
   expect(p1.introduce()).toBe('大家好，我是高志坚');
})

test('两个人的 introduce 方法占用两份内存', () => {
   const p1 = newPerson1('高志坚');
   const p2 = newPerson1('高志坚');
   expect(p1.introduce).not.toBe(p2.introduce);
})

test('通过 newPerson2() 创建"李岁"对象', () => {
   const p1 = newPerson2('李岁');
   expect(p1.name).toBe('李岁');
   expect(p1.introduce()).toBe('大家好，我是李岁');

   p1.name = '岁岁';
   expect(p1.introduce()).toBe('大家好，我是岁岁');
})


test('两个人共享同一个 introduce 方法', () => {
   const p1 = newPerson2('杨小孩');
   const p2 = newPerson2('狗娃');
   expect(p1.whichIntroduce).toBe(p2.whichIntroduce);
})

test('修改 introduce() 方法，可以影响所有对象', () => {
   const p1 = newPerson3('诸葛渊');
   const p2 = newPerson3('清旺来');
   expect(p1.introduce()).toBe('大家好，我是诸葛渊');
   expect(p2.introduce()).toBe('大家好，我是清旺来');

   p1.__myProto__.introduce = function (me) {
      return '诸君安好，仆' + me.name;
   }
   expect(p1.introduce()).toBe('诸君安好，仆诸葛渊');
   expect(p2.introduce()).toBe('诸君安好，仆清旺来');

}
)

test('通过代理访问原型上的方法', () => {
   const p = new newPerson4('吕状元'); 
   expect(p.introduce()).toBe('大家好，我是吕状元');
 })

 test('通过代理访问原型上的字段', () => {
   const p = new newPerson4('吕状元'); 
   expect(p.nationality).toBe('中国');
 })

 test('覆盖原型上的方法', () => { 
   const p = new newPerson4('吕状元');
   p.introduce = function (me) {
      return '诸君安好，仆' + me.name;
   }
   expect(p.introduce()).toBe('诸君安好，仆吕状元');
 })

 test('创建具有原型的动物对象', () => { 
   const animal = newAnimal('大老虎');
   expect(animal.roar()).toBe('大老虎嗷嗷叫');
 })


// test('学生做功课', () => { 
//    const student = newStudent('高志坚');
//    expect(student.doHomework(student)).toBe('大家好，我是高志坚, 正在做作业');
// })

// test('学生介绍自己', () => { 
//    const student = newStudent('诸葛渊');
//    expect(student.introduce(student)).toBe('大家好，我是诸葛渊');
// })
