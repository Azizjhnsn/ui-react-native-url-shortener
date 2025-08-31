const users = [
  {
    id: 1,
    name: "John Doe",
    username: "johnd",
    email: "john@example.com",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    location: "New York, USA",
    joinedAt: "2023-06-12"
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "janes",
    email: "jane@example.com",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    location: "London, UK",
    joinedAt: "2022-11-05"
  },
  {
    id: 3,
    name: "Michael Brown",
    username: "mikeb",
    email: "mike@example.com",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    location: "Sydney, Australia",
    joinedAt: "2024-01-21"
  },
  {
    id: 4,
    name: "Ghael Shown",
    username: "Ghkeb",
    email: "ghke@example.com",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    location: "Sydney, Australia",
    joinedAt: "2021-01-21"
  },
  {
    id: 5,
    name: "Chnnael Don",
    username: "channel",
    email: "channele@example.com",
    avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    location: "Sydney, Australia",
    joinedAt: "2024-03-21"
  }
]; 

const Users = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(users);
    }, 100);
  });


export default Users;
