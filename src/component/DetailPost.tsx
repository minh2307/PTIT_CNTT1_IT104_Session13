import React, { Component } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface Props {
  post: Post;
}

export default class DetailPost extends Component<Props> {
  render() {
    const { post } = this.props;
    return (
      <>
        <p>id: {post.id}</p>
        <p>Title: {post.title}</p>
        <p>Content: {post.content}</p>
        <p>Author: {post.author}</p>
      </>
    );
  }
}
