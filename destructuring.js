const apiResponse = {
  status: "success",
  timestamp: "2026-01-29T10:30:00Z",
  data: {
    users: [
      {
        id: 101,
        profile: {
          firstName: "Nayem",
          lastName: "Rahman",
          age: 26,
          contact: {
            email: "nayem@example.com",
            phone: "01700000000",
          },
        },
        roles: ["admin", "editor"],
        isActive: true,
      },
      {
        id: 102,
        profile: {
          firstName: "Sara",
          lastName: "Islam",
          contact: {
            email: "sara@example.com",
          },
        },
        roles: ["viewer"],
        isActive: false,
      },
    ],
    meta: {
      totalUsers: 2,
      page: 1,
      limit: 10,
    },
  },
};

// Task 1
let { status, data: {meta: { totalUsers }}} = apiResponse; // desructured status and totalUsers
let { profile: { firstName, contact: { email }}} = apiResponse.data.users[0]; // desructured firstName and email of first user
let { profile: { contact: { phone = "Not Provided" }}} = apiResponse.data.users[1]; // desructured firstName and email of second user and set default value for phone

// Task 2
let { profile: { firstName:fname, lastName:lname }} = apiResponse.data.users[0]; // renamed firstName and lastName of first user

// Task 3
let { roles } = apiResponse.data.users[0]; // desructured roles of first user
let [primaryRole, ...otherRoles] = roles; // used rest operator to get primaryRole and otherRoles

// Task 4
let { id, ...restUserData } = apiResponse.data.users[0]; // used rest operator to get id and rest of user data

// Task 5
const firstUser1 = apiResponse.data.users[0];
const updatedFirstUser = {
    ...firstUser1,
    id: 999,
    roles: [...firstUser1.roles, "super-admin"],
}
// console.log(updatedFirstUser);

// Task 6
const userLog = ( user ) => {
    const { profile: { firstName, lastName, contact: {email} }, roles } = user;
    const primaryRole = roles[0];

    const res = `Full Name: ${firstName} ${lastName}\nEmail: ${email}\nPrimary Role: ${primaryRole}`;
    return res;
}

const output = userLog(updatedFirstUser)
console.log(output);

// Task 6 advanced
const userLog2 = ({
  profile: { firstName, lastName, contact: { email } },
  roles: [primaryRole]
}) => {
  return `Full Name: ${firstName} ${lastName}
Email: ${email}
Primary Role: ${primaryRole}`;
};

// Task 7
const [firstUser, secondUser, ...otherUsers] = apiResponse.data.users;

// Task 8

const defaultFilters = { page: 1, limit: 10, sort: "asc" };
const userFilters = { limit: 5, search: "nayem" };

const finalFilters = {
  ...defaultFilters,
  ...userFilters,
};
