const { newLiHuowang,
   newLiNa,
   oldPerson,
   newPerson,
   newStudent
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
   const p1 = newPerson('高志坚');
   expect(p1.name).toBe('高志坚');
   expect(p1.introduce(p1)).toBe('大家好，我是高志坚');
})

test('两个人的 introduce 方法占用两份内存', () => { 
   const p1 = oldPerson('高志坚');
   const p2 = oldPerson('高志坚');
   expect(p1.introduce).not.toBe(p2.introduce);
})

test('两个人共享同一个 introduce 方法', () => { 
   const p1 = newPerson('高志坚');
   const p2 = newPerson('狗娃');
   expect(p1.introduce).toBe(p2.introduce);
   expect(p1.introduce(p1)).toBe('大家好，我是高志坚');
    expect(p1.introduce(p1)).toBe('大家好，我是高志坚');
})

test('学生做功课', () => { 
   const student = newStudent('高志坚');
   expect(student.doHomework(student)).toBe('大家好，我是高志坚, 正在做作业');
})
