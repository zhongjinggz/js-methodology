const { newLiHuowang,
   newLiNa,
   newPerson
 } = require('../person.js');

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

test('通过 newPerson() 创建‘高志坚"对象"', () => { 
   const result = newPerson('高志坚');
   expect(result.name).toBe('高志坚');
   expect(result.introduce()).toBe('大家好，我是高志坚');
})

