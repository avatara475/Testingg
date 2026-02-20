// const originalLibrary = [
//   {
//     id: 1,
//     title: "The Great Gatsby",
//     author: {
//       name: "F. Scott Fitzgerald",
//       stats: { age: 44, nationality: "American" }
//     },
//     tags: ["classic", "novel"],
//     metadata: {
//       checkedOut: false,
//       history: [{ date: "2023-01-01", user: "Alice" }]
//     }
//   },
//   {
//     id: 2,
//     title: "1984",
//     author: {
//       name: "George Orwell",
//       stats: { age: 46, nationality: "British" }
//     },
//     tags: ["dystopian", "sci-fi"],
//     metadata: {
//       checkedOut: true,
//       history: [{ date: "2023-05-12", user: "Bob" }]
//     }
//   }
// ];

// const users = [
//   {
//     id: 1,
//     name: "Alice",
//     status: "active",
//     tasks: [{ id: 101, title: "Clean Room", completed: false }, { id: 102, title: "Code", completed: false }]
//   },
//   {
//     id: 2,
//     name: "Bob",
//     status: "inactive",
//     tasks: [{ id: 102, title: "Code", completed: false }]
//   }
// ];


// const products = [
//   {
//     id: "p1",
//     name: "MacBook",
//     details: { price: 1200, specs: { color: "Silver", storage: "512GB" } }
//   },
//   {
//     id: "p2",
//     name: "Mouse",
//     details: { price: 50, specs: { color: "Black", storage: "N/A" } }
//   }
// ];

// const posts = [
//   { id: 1, content: "Learning JavaScript is fun!", tags: [] },
//   { id: 2, content: "The weather is nice today.", tags: ["nature"] },
//   { id: 3, content: "JavaScript is everywhere and it is very powerful for web development.", tags: ["programming"] }
// ];



// // Your code here:

// const transformArray = (data) =>{
//     const clone = structuredClone(data);

//     // let filter = clone.filter((item,index)=>item.status==="active").map((item,index)=>{
//     //     return{
//     //         ...item,
//     //         tasks:item.tasks.map(item=>{
//     //             return {
//     //                 ...item,
//     //                 id:item.id,
//     //                 title:item.title,
//     //                 completed:!item.completed
//     //             }
//     //         })
//     //     }
//     // })
//     // let find = filter[0]?.tasks?.filter(item=> item.id===102)

//     // let filter = data?.map((item)=>{
//     //     return{
//     //         ...item,
//     //         price:item?.details?.price,
//     //         color:item?.details.specs.color,
//     //         isExpensive:item?.details?.price>500?true:false
            
//     //     }
//     // })
    
//     // let filter = clone.map((item,index)=>{
//     //     return{
//     //         ...item,
//     //         tags:[
//     //             ...item.tags,
//     //             ...item.content.length>30?["long-read"]:[],
//     //             ...item.content?.includes('JavaScript')?["tech"]:[]
//     //         ]
//     //     }
//     // })

//     const myCounter = createCounter(10, 5);
//     console.log(myCounter.increment()); // Should return 15
//     console.log(myCounter.increment()); // Should return 20
//     console.log(myCounter.decrement()); // Should return 15
//     return filter
// }


const createCounter = (startValue, step) => {
    // Private variable
    let count = startValue;
    
    return {
        increment: () => {
            count += step;
            return count;
        },
        decrement: () => {
            count -= step;
            return count;
        }
    };
};

const myCounter = createCounter(10, 5);
console.log(myCounter.increment()); // 15
console.log(myCounter.increment()); // 20
console.log(myCounter.decrement()); // 15
