function paintLetterboxes(start, end) {
//given a start, end int
// return arr of counted letters that need to be painted. 
//
  
  let freq = Array(10).fill(0)
  
  for( let nums=start; nums<= end; nums++) {
    nums.toString().split('').forEach(x => freq[x]++)
  }
   return freq                          
}

console.log(paintLetterboxes(126,129))