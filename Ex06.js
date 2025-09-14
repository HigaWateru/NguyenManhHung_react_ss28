const task1 = (nextTask) => {
    setTimeout(() => {
        console.log(`Task1 được thực thi`)
        nextTask()
    }, 1000)
}

const task2 = (nextTask) => {
    setTimeout(() => {
        console.log(`Task2 được thực thi`)
        nextTask()
    }, 1500)
}

const task3 = (nextTask) => {
    setTimeout(() => {
        console.log(`Task3 được thực thi`)
        nextTask()
    }, 2000)
}

task1(() => task2(() => task3(() => console.log('Hoàn thành'))))
