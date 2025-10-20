import { reviewbook } from "./data.js";

function init() {
  let allBook = reviewbook();
  let totalBook = allBook.length;

  function paintstate() {
    const totalBookElement = document.getElementById("totalBookId");

    let spanElem = document.createElement("span");
    spanElem.innerText = totalBook;
    totalBookElement.append(spanElem);
  }
  paintstate();
}

init();
