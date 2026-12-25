// callback hell 
// const cook = (food: string, done: (meal: string) => void ) => {
//     setTimeout(()=>{
//         done(`Cooked ${food}`)
//     }, 1000)
// }
// cook("rice", (rice)=>{
//     console.log(rice)
//     cook("chicken", (chicken)=>{
//         console.log(chicken)
//         cook("fish", (fish)=>{
//             console.log(fish)
//             console.log("Lunch is ready!")
//         })
//     })
// })

// using promise 
const cookAsync = (food: string): Promise<string> =>{
    return new Promise((resolve, reject) =>{
        setTimeout (()=>{
            if ( food === ""){
                reject(new Error("No Food given"))
                return
            }
            resolve(`Cooked ${food}`)
        }, 1000)
    })
}

cookAsync("rice")
  .then((rice) => {
    console.log(rice);
    return cookAsync("chicken");
  })
  .then((chicken) => console.log(chicken))
  .catch((error) => console.log("Problem:", error.message));

cookAsync("")
  .then((result) =>{
    console.log(result)
  })
  .catch((error) => console.log("Problem:", error.message));