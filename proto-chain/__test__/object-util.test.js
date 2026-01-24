const { newConstructor
} = require('../object-util.js');

test('利用 newConstructor 创建了"李火旺“对象', () => {
   const newPerson = newConstructor(
      function(name) {
         const p = {};
         p.name = name;
         return p;
      },
      {
         introduce: function(me) {
            return `大家好，我是${me.name}`;
         },
         nationality: '中国' 
      }
   )
   const result = newPerson('李火旺');
   expect(result.name).toBe('李火旺');
   // expect(result.introduce()).toBe('大家好，我是李火旺');
})
