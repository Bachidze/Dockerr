# ------------------------------------------------------
# THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
# ------------------------------------------------------

type UsersPaylaod {
  _id: String!
  fullName: String!
  email: String!
  age: Float!
}

type PostsPaylaod {
  _id: String!
  title: String!
  content: String!
}

type Query {
  getUsers: [UsersPaylaod!]
  getUserById(id: UserInputID!): UsersPaylaod
  getAllPosts: [PostsPaylaod!]
  getPostById(id: PostIDInput!): PostsPaylaod!
}

input UserInputID {
  id: String!
}

input PostIDInput {
  id: String!
}

type Mutation {
  createUser(createUser: CreateUserInput!): UsersPaylaod!
  createPost(data: CreatePostInput!): PostsPaylaod!
  updatePost(postId: PostIDInput!, data: UpdatePostInput!): PostsPaylaod!
}

input CreateUserInput {
  fullName: String!
  email: String!
  age: Float!
}

input CreatePostInput {
  title: String!
  content: String!
}

input UpdatePostInput {
  title: String
  content: String
}