/**
 * @param {number[]} arr
 * @param {number} key
 * @return {number}
 */
class Solution {
    search(arr, key) {
        // code here
        let l =0
        let r = arr.length -1
        while(l<=r){
            let mid = Math.floor((r+l)/2)
            if(arr[mid] ==key){
                return mid
            }
            else  if(arr[l]<=arr[mid]){
                if(key >=arr[l] && key <arr[mid]){
                    r = mid -1
                }
                else{
                    l = mid +1
                }
            }
            else{
                if(key >arr[mid] && key<=arr[r]){
                    l= mid +1
                }
                else{
                    r = mid -1
                }
            }
        }
        return -1
    }
}
