const books = [
  {
    title: "Title1",
    authorName: "Author1",
    releaseYear: 2021
  }, {
    title: "Title2",
    authorName: "Author2",
    releaseYear: 2022
  }, {
    title: "Title3",
    authorName: "Author3",
    releaseYear: 1940
  }
];

function sortByYear(book1, book2) {
  const year1 = book1.releaseYear;
  const year2 = book2.releaseYear;
  if(year1 < year2) {
    return -1;
  } else if (year1 > year2) {
    return 1;
  } else {
    return 0;
  }
}

let filteredBooks = books.filter(book => book.releaseYear > 1950);
filteredBooks.sort(sortByYear);