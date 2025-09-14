const iterable = [1, 3, 5, 7, 9]

// we're iterating over the items themselves
for(let i of iterable){
    console.log(i); 
}

// we're iterating on the indices of the items
for(let j in iterable){
    console.log(j);
}