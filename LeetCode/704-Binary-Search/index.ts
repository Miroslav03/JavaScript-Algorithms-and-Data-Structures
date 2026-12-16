function search(nums: number[], target: number): number {
    if(nums.length === 1 && target === nums[0]) return 0

    let left = 0
    let right = nums.length - 1
    let mid = Math.floor((right + left) / 2)

    while(left <= right){
        if(target === nums[mid]){
            return mid
        }

        if(target > nums[mid]){
            left = mid + 1
        }

        if(target < nums[mid]){
            right = mid - 1
        }

        mid = Math.floor((right + left) / 2)
    }

    return -1
};

function searchRecursive(nums: number[], target: number): number {
    let left = 0 
    let right = nums.length - 1

    function execution(left:number, right:number):number{
        if(left > right) return -1
        
        const mid = Math.floor((left + right) / 2)

        if(nums[mid] === target) return mid

        if(nums[mid] > target){
            right = mid - 1
        }else{
            left = mid + 1
        }

       return execution(left,right)
    } 

   return execution(left,right)
}