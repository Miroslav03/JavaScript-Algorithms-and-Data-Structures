
function fib(n: number): number {
    const cache = new Map<number,number>()

    function calculation(k:number): number{
        const cached = cache.get(k)

        if(cached !== undefined) return cached
        
        if(k <= 0) return 0
        if(k === 1) return 1

        const result = calculation(k - 1) + calculation(k - 2)
        
        cache.set(k,result)

        return result
    } 

    return calculation(n)
};