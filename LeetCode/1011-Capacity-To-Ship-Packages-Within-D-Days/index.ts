function shipWithinDays(weights: number[], days: number): number {
    let total = 0
    let maxWeight = weights[0]

    for(const weight of weights){
        total += weight
        maxWeight = Math.max(maxWeight,weight)
    }

    let left = maxWeight
    let right = total

    while(left < right) {
        const mid = Math.floor((left + right) / 2)

        let usedDays = 1
        let currentWight = 0

        for(const weight of weights){
           if((currentWight + weight) > mid){
                usedDays++
                currentWight = 0
           }

           currentWight += weight

           if(usedDays > days) break
        }

        if(usedDays <= days){
            right = mid
        }else{
            left = mid + 1
        }
    }

    return left
};