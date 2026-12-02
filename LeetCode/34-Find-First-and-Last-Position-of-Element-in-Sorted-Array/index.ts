function findBoundary(
    nums: number[],
    target: number,
    boundary: 'first' | 'last'
): number {
    let left = 0
    let right = nums.length - 1
    let candidate = -1

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (nums[mid] === target) {
            candidate = mid

            if (boundary === 'first') {
                right = mid - 1
            } else {
                left = mid + 1
            }
        } else if (nums[mid] > target) {
            right = mid - 1
        } else {
            left = mid + 1
        }
    }

    return candidate
}

function searchRange(nums: number[], target: number): number[] {
    const start = findBoundary(nums, target, 'first')

    if (start === -1) return [-1, -1]

    const end = findBoundary(nums, target, 'last')

    return [start, end]
}