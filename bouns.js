// console.log("hi");
let arr = [2,3,4,7,11];

var findKthPositive = function(arr, k) {
    let i = 0;

    for (let current = 1; ; current++) {

        if (i < arr.length && arr[i] === current) {
            i++;
        } else {
            k--;

            if (k === 0) {
                return current;
            }
        }

    }
};

console.log(findKthPositive(arr , 5));
