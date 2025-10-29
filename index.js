
async function getBooks() {

    try{
        const response = await fetch('https://upadhayay.github.io/db.json');
        const data = await response.json();
        console.log(data);
    } catch {
        console.error('Error fetching the books data: '+ error);
    }
}

getBooks();