import React, { Component } from "react";

interface AppState {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
}

export default class Theme extends Component<object, AppState> {
  constructor(props: object) {
    super(props);

    this.state = {
      theme: "light",
      language: "english",
    };
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      theme: prevState.theme === "light" ? "dark" : "light",
    }));
  };

  toggleLanguage = () => {
    this.setState((prevState) => ({
      language: prevState.language === "english" ? "vietnamese" : "english",
    }));
  };

  render() {
    const { theme, language } = this.state;

    const backgroundColor = theme === "light" ? "#f1f5f9" : "#1e293b";
    const color = theme === "light" ? "#000" : "#fff";

    const greeting = language === "english" ? "Tiếng anh" : "Tiếng Việt";

    return (
      <div
        style={{
          backgroundColor,
          color,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h1>{greeting}</h1>
        <button onClick={this.toggleTheme} style={{ margin: "5px" }}>
          Toggle Theme
        </button>
        <button onClick={this.toggleLanguage} style={{ margin: "5px" }}>
          Toggle Language
        </button>
      </div>
    );
  }
}
