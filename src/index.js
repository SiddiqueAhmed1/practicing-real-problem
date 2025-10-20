import { reviewbook } from "./data.js";

function init() {
  let allBook = reviewbook();

  paintstate(allBook);
}

function paintstate(allBook) {
  const flatBookElem = allBook.flat();
  const totalBook = allBook.length;
  const totalReview = flatBookElem.length;
  const sumReview = flatBookElem.reduce((acc, current) => {
    return acc + current.rating;
  }, 0);
  const reviewDivision = sumReview / flatBookElem.length;

  // total book
  const totalBookElement = document.getElementById("totalBookId");
  addState(totalBookElement, totalBook);

  // total review
  const totalBookReview = document.getElementById("totalReview");
  addState(totalBookReview, totalReview);

  // average review
  const averageReviewElem = document.getElementById("averageReview");
  addState(averageReviewElem, reviewDivision.toFixed(2));
}

function addState(elem, value) {
  const spanElem = document.createElement("span");

  spanElem.innerText = value;
  elem.append(spanElem);
}

init();
