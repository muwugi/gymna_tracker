import React from "react";

// older component, wrote this one as a class before switching to hooks
class BodyweightLog extends React.Component {
  constructor(props) {
    super(props);
    const saved = localStorage.getItem("bodyweight");
    this.state = {
      entries: saved ? JSON.parse(saved) : [],
      value: "",
    };
  }

  add = () => {
    const kg = parseFloat(this.state.value);
    const d = new Date();
    const entry = {
      date: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`,
      kg: kg,
    };
    const entries = [...this.state.entries, entry];
    localStorage.setItem("bodyweight", JSON.stringify(entries));
    this.setState({ entries: entries, value: "" });
  };

  render() {
    const last = this.state.entries.slice(-5).reverse();
    return (
      <div className="card body" style={{ marginBottom: 16 }}>
        <h2>Bodyweight</h2>
        <div className="row">
          <input
            type="number"
            step="0.1"
            placeholder="kg"
            value={this.state.value}
            onChange={(e) => this.setState({ value: e.target.value })}
          />
          <button onClick={this.add}>Save</button>
        </div>
        <ul>
          {last.map((e, i) => (
            <li key={i} className="set-row">
              <span className="muted">{e.date}</span>
              <span>{e.kg}kg</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default BodyweightLog;
