export const numbers = (nums) => {
    const arr = nums.map((n) => Number(n));
    return `[${arr.join(", ")}]`;
}

export const percent = (n) => {
    const num = Number(n);
    return `${num.toFixed(1)}`;
}