import React, { Component } from "react";

type Info = {
  id: number;
  name: string;
  birthDay: string;
  location: string;
};

export default class Exercises02 extends Component<object, Info> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: 1,
      name: "Nguyễn Sơn Minh",
      birthDay: "20/12/2023",
      location: "Thanh Xuân, Hà Nội",
    };
  }

  render() {
    return (
      <>
        <b>Thông tin cá nhân</b>
        <p>ID: {this.state.id}</p>
        <p>Tên: {this.state.name}</p>
        <p>Ngày sinh: {this.state.birthDay}</p>
        <p>Địa chỉ: {this.state.location}</p>
      </>
    );
  }
}
