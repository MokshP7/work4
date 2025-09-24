import React from "react";

class Student extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      chocolate: "Dark Chocolate",
      solids: "cocoa",
    };
  }
  favoritechocolate = () => {
    this.setState({ favorite_chocolate: "White Chocolate" });
  }

 }
 favoritesolids = () => {
   this.setState({ favorite_solids: "milk" });
 }
  render() {
    return (
      <div>
        <h1>Chocolate Details</h1>
        <p>Chocolate Ingredients for {this.state.chocolate} cocoa butter, sugar and {this.state.solids}.</p>
        <button type="button" onClick={this.favoritechocolate}>Click me </button>
        <button type="button" onClick={this.favoritesolids}>Click me </button>
      </div>
    );
  }
}

export default Student;