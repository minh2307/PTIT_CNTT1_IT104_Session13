import React, { Component } from "react";
import DetailPost from "./DetailPost";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

const listPost: Post[] = [
  {
    id: 1,
    title: "Tại sao nên học ReactJS",
    content: "Học ReactJS để đi làm",
    author: "David",
  },
  {
    id: 2,
    title: "Props trong ReactJS",
    content: "Props giúp truyền dữ liệu từ component con xuống component cha",
    author: "Linda",
  },
  {
    id: 3,
    title: "State trong ReactJS là gì?",
    content: "State giúp trữ trang thái dữ liệu bên trong một component",
    author: "David",
  },
];

export default class ListPost extends Component {
  render() {
    return (
      <>
        <h5>Danh sách bài viết</h5>
        {listPost.map((post) => (
          <DetailPost key={post.id} post={post} />
        ))}
      </>
    );
  }
}
