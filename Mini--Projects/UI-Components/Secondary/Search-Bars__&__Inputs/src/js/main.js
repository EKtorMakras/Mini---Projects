import "../css/normalize.css";
import "../sass/style.scss";

//* ------------------------- Expanding Search Bars ------------------------- *//

//$ --------------- expandingSearchBar1 --------------- $//

const expandingSearchBar1Wrapper = document.querySelector(".expandingSearchBar1__items-wrapper");
const expandingSearchBar1Magnifier = document.querySelector(".expandingSearchBar1__icon--magnifier");

expandingSearchBar1Magnifier.addEventListener("click", () => {
  expandingSearchBar1Wrapper.classList.toggle("active");
});

//$ --------------- End Of expandingSearchBar1 --------------- $//

//$ --------------- Project 1 --------------- $//
//$ --------------- End Of Project 1 --------------- $//

//* ------------------------- End Of Expanding Search Bars ------------------------- *//
