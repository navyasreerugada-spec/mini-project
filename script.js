let books = [];

function addBook() {

    let id = document.getElementById("bookId").value;
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("authorName").value;

    if(id === "" || name === "" || author === ""){
        alert("Please fill all fields");
        return;
    }

    let book = {
        id: id,
        name: name,
        author: author
    };

    books.push(book);

    displayBooks();

    document.getElementById("bookId").value = "";
    document.getElementById("bookName").value = "";
    document.getElementById("authorName").value = "";
}

function displayBooks() {

    let table = document.getElementById("bookTable");

    table.innerHTML = "";

    books.forEach((book, index) => {

        table.innerHTML += `
        <tr>
            <td>${book.id}</td>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteBook(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteBook(index){
    books.splice(index,1);
    displayBooks();
}