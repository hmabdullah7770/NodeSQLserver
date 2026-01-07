export const UserSchema = {
  name: "User",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "nvarchar",
      length: 100,
    },
    age: {
      type: "int",
    },
  },
};
