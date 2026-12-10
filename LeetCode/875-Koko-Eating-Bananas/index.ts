function minEatingSpeed(piles: number[], h: number): number {
    let maxPile = 0

    for (const pile of piles) {
        maxPile = Math.max(maxPile, pile)
    }

    let left = 1
    let right = maxPile

    while (left <= right) {
        const speed = Math.floor((left + right) / 2)
        let hoursLeft = h

        for (const pile of piles) {
            const hoursNeeded = Math.ceil(pile / speed)
            hoursLeft -= hoursNeeded

            if (hoursLeft < 0) break
        }

        if (hoursLeft >= 0) {
            right = speed - 1
        } else {
            left = speed + 1
        }
    }

    return left
}