import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      list: [],
      item: ""
    };
  }

  handleChange = (event) => {
    this.setState({ item: event.target.value });
  };

  handleAddItem = () => {
    const { item, list } = this.state;
    if (item.trim() !== "") {
      this.setState({
        list: [...list, item],
        item: "" // reset ô input
      });
    } else {
      alert("Vui lòng nhập công việc!");
    }
  };

  render() {
    const { list, item } = this.state;
    return (
      <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
        <h1>Todo List</h1>
        <div>
          <input
            type="text"
            value={item}
            onChange={this.handleChange}
            placeholder="Nhập công việc..."
          />
          <button onClick={this.handleAddItem} style={{ marginLeft: "10px" }}>
            Add
          </button>
        </div>
        <ul style={{ marginTop: "20px" }}>
          {list.map((todo, index) => (
            <li key={index}>{todo}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;
