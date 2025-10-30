# customReact + Evaluated Expression

 - Custom React
  - The jsx tag is basically a function, whether write it like this <App/> or this App().
  - What happens under the hood:
    - The function containing HTML is converted to Object, which is then rendered by the ReactDOM, and sent to root HTML
    - If we try to make our own Object, we would have to follow a syntax provided by react in order to do that. (Use of React.createElement())
  - Check out the App.jsx file to make it more clear
  - Syntax: 
    - (
        type,
        props,
        children,
        evaluated expression,
        etc....
    )

 - Now, what are evaluated expressions.
  - While using jsx tags, we write like this "<h1> Hello {ans} </h1>"
  - Here anything inside {} will be considered a variable and an evaluated expression, meaning we can't write elaborated code inside it, 
  it just provides us the final variable which we want it to carry or display
  - Like here store const ans = "World"; and later on it will be rendered like Hello World
