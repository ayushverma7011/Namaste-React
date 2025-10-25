// const heading= React.createElement("h1", {id: "heading"}, "Hello World from React!");
// const root= ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);
//ReactElement at the end of the day is just a JS Object and this React Element becomes HTML which browser can understand and render on the screen.

const parent= React.createElement("div", {id: "parent"}, 
    [React.createElement("div", {id: "child"},
        [React.createElement("h1", {}, "I'm an H1 Tag"), 
        React.createElement("h2", {}, "I'm an H2 Tag")]
    ),],
    [React.createElement("div", {id: "child2"},
        [React.createElement("h1", {}, "I'm an H1 Tag"), 
        React.createElement("h2", {}, "I'm an H2 Tag")]
    )]
);
const root= ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
console.log(parent);