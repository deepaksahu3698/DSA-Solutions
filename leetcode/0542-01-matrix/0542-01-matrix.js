/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
var updateMatrix = function(mat) {
    let r = mat.length
    let c = mat[0].length
    let ans = []
    for(let k =0;k<r;k++){
        ans.push(new Array(c).fill(0))
    }
    for(let i =0;i<r;i++){
        for(let j =0;j<c;j++){
            if(mat[i][j] == 0){
                ans[i][j] = 0
            }
            else{
                let minD = Infinity
                for(let x =0;x<r;x++){
                    for(let y =0;y<c;y++){
                        if(mat[x][y] ==0){
                            let abs = Math.abs(i-x) + Math.abs(j-y)
                            minD =Math.min(minD,abs)
                        }
                    }
                }
                ans[i][j] = minD
            }
        }
    }
    return ans
};