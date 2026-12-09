/**
 * @param {number[]} arr
 * @return {number[]}
 */
var pancakeSort = function(arr) {
    let n =arr.length
    let ans =[]

    for(let i = n;i>1;i--){
        let maxInd =0
        for(let j =1;j<i;j++){
            if(arr[j] > arr[maxInd]){
                maxInd =j
            }
        }
        if(maxInd == i -1) continue

        if(maxInd !== 0){
            let l =0
            let r = maxInd
            while(l<r){
                let temp =arr[l]
                arr[l] = arr[r]
                arr[r] =temp
                l++
                r--
            }
            ans.push(maxInd +1)
        }
        let l =0
        let r = i-1
        while(l<r){
            let temp =arr[l]
                arr[l] = arr[r]
                arr[r] =temp
                l++
                r--
        }
       ans.push(i)

    }
    return ans
};