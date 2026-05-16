//JSX -> JavaScript XML
//JSX is a syntax extension that lets you write HTML-like code inside JavaScript. IT's primarily used in react.

// Vanila.js(pure form of vanila.js)

// function createElementsJS() {
//   const h1 = document.createElement("h1");
//   const p = document.createElement("p");

//   h1.setAttribute("class", "heading");
//   const body = document.querySelector("body");
//   body.append(h1, p);
// }

//Using JSX:
// createElementsJS();
//First Chyaracter: uppercase
//JSX must return(<div></div>);
//jsx call: <CreateElementsJS/>

function CreateElementsJS() {
  return;
  //<> fragment(Wrap Multiple <div> (wrap all the html code))
  <>
    <div>
      <h1>Heading</h1>
      <p>Paragraph</p>
    </div>
  </>;
}

<CreateElementsJS />;
