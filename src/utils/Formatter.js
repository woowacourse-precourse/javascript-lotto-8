export const formatNumber = (nums) => {
    const arr = nums.map((n) => Number(n));
    return `[${arr.join(", ")}]`;
}

export const formatPercent = (n) => {
    const num = Number(n);
    return `${num.toFixed(1)}`;
}