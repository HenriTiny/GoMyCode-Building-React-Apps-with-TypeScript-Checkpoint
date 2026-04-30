/*
Code 02 : 
    import React, { Component } from 'react'; 
	class Counter extends Component { 
		state = {
		count: 0
	};
	increment = () => {
		this.setState({ count: this.state.count + 1 }); 
	}; 
	render() { 
		return 
		( <div> 
			<p>Count: {this.state.count}</p> 
			<button onClick={this.increment}>Increment</button> 
			</div> );
		}
	} 
	export default Counter;

To convert this code in TypeScript
We need to be explicit about the types of props.

*/
//import does not change
import React, { Component } from 'react';

//we defined an interface for the state of the component
//state contains one props, count and his type is number
interface State {
	count: number;
}

//Declaration of the Counter class
//The Counter class extends React's Component class
//<{}, State> are the types we pass to the component
//first parameter '{}' is empty because the component does not expect external props
//second parameter 'State' is the type of the component's state.
class Counter extends Component<{}, State> {
	//we initialize State to 0
	state: State = {
		count: 0
	};

	//we increment the count value, count: this.state.count +1
	//this.setstate is the react method that allow us to update the sate of the component
	increment = () => {
		this.setState({ count: this.state.count + 1 });
	};

	//render
	render() {
		return (
			<div>
				<p>Count: {this.state.count}</p>
				<button onClick={this.increment}>Increment</button>
			</div>
		);
	}
}

//export does not change
export default Counter;