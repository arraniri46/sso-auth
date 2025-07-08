// Use DBML to define your database structure
// Docs: https://dbml.dbdiagram.io/docs

Table users {
  id integer [primary key]
  nip varchar
  email varchar
  password_hash varchar
  full_name varchar
  department varchar
  position varchar
  is_active bool
  role varchar
  created_at timestamp
}

Table posts {
  id integer [primary key]
  title varchar
  body text [note: 'Content of the post']
  user_id integer [not null]
  status varchar
  created_at timestamp
}

Table permissions {
  id integer [primary key]
  name varchar
  description varchar
  created_at datetime
  updated_at datetime
}

Table roles {
  id integer [primary key]
  name varchar
}

Table role_permissions {
  role_id integer
  permission_id integer
}

Ref user_posts: posts.user_id > users.id // many-to-one

// Ref: users.id < follows.following_user_id

// Ref: users.id < follows.followed_user_id
