class MathArray extends Array {
   sum(){
     return this.reduce((a, b) => a + b, 0)
   }
   average(){
    return this.reduce((a, b) => a + b, 0) / this.length
   }
   even(){
      return this.filter(el => el % 2 == 0)
   }
   bigger10(){
      return this.filter(el => el > 10)
   }
   custom(){
      return this.join('-')
   }
}

export default MathArray