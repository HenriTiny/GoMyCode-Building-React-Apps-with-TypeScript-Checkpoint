/*
Code 01 : 
    import React from 'react'; 
    const Greeting = ({ name }) => { 
        return <div>Hello, {name}!</div>;
    };
    export default Greeting;

To convert this code in TypeScript
We need to be explicit about the types of props.

*/
//import does not change
import React from 'react';

//We define a type for the component’s props
//The name prop should be a string.
//name? with question mark make the prop of the component optional
//to make the name require, we just change 'name?: string;' by 'name: string;'
type GreetingProps = {
    name?: string;
};

//with ({ name }: GreetingProps) the prop received should respect the type GreetingProps
const Greeting = ({ name }: GreetingProps) => { 
    return <div>Hello, {name}!</div>;
};

//export does not change
export default Greeting;

//<Greeting name="Jhon" /> => Hello, Jhon!
//<Greeting /> => Hello, !
//<Greeting name={123} /> => error