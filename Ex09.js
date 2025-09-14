const myMap = (arr, callback) => {
    const result = []
    for (let i = 0; i < arr.length; i++) result.push(callback(arr[i], i, arr))
    console.log(result)
}
myMap([1, 2, 3, 4, 5, 6], num => num * 2)
