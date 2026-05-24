// 1
function block() {
    for (let i = 1; i < 10000000000; i++) {}

    console.log("block დასრულდა")
}

console.log("one")

setTimeout(() => {
    block()
}, 0)

console.log("two")


// 2
function success() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("წარმატებულია")
        }, 1000)
    })
}

function fail() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("შეცდომაა")
        }, 1000)
    })
}

success()
    .then(res => console.log(res))
    .catch(err => console.log(err))

fail()
    .then(res => console.log(res))
    .catch(err => console.log(err))

Promise.allSettled([success(), fail()])
    .then(data => console.log(data))


// 3
let p1 = new Promise((resolve, reject) => {
    setTimeout(() => reject("error 1"), 3000)
})

let p2 = new Promise((resolve, reject) => {
    setTimeout(() => reject("error 2"), 2000)
})

let p3 = new Promise((resolve) => {
    setTimeout(() => resolve("success"), 1000)
})

let p4 = new Promise((resolve) => {
    setTimeout(() => resolve("success 2"), 4000)
})

Promise.any([p1, p2, p3, p4])
    .then(res => console.log(res))
    .catch(err => console.log(err))


// 4
let promises = [
    new Promise(resolve => setTimeout(() => resolve("ok"), 1000)),
    new Promise((resolve, reject) => setTimeout(() => reject("error"), 1000)),
    new Promise(resolve => setTimeout(() => resolve("ok 2"), 1000)),
    new Promise((resolve, reject) => setTimeout(() => reject("error 2"), 1000))
]

Promise.allSettled(promises)
    .then(data => {

        let result = data.reduce((acc, item) => {

            if (item.status === "fulfilled") {
                acc.success++
            } else {
                acc.fail++
            }

            return acc

        }, {
            success: 0,
            fail: 0
        })

        console.log(result)

    })


// 5
let promises2 = [
    new Promise(resolve => setTimeout(() => resolve("ok"), 1000)),
    new Promise((resolve, reject) => setTimeout(() => reject("error 1"), 1000)),
    new Promise(resolve => setTimeout(() => resolve("ok 2"), 1000)),
    new Promise((resolve, reject) => setTimeout(() => reject("error 2"), 1000)),
    new Promise((resolve, reject) => setTimeout(() => reject("error 3"), 1000))
]

Promise.allSettled(promises2)
    .then(data => {

        let rejected = data.filter(item => {
            return item.status === "rejected"
        })

        console.log(rejected)

    })


// 6
let api1 = "https://jsonplaceholder.typicode.com/users"
let api2 = "https://jsonplaceholder.typicode.com/posts"

Promise.all([
    fetch(api1),
    fetch(api2)
])
.then(responses => {
    return Promise.all([
        responses[0].json(),
        responses[1].json()
    ])
})
.then(data => {
    console.log(data[0])
    console.log(data[1])
})
.catch(err => console.log(err))