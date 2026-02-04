export const initAdmin = () => {
  const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    const adminUser = {
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      isAdmin: true
    };
    localStorage.setItem("user", JSON.stringify(adminUser));
    localStorage.setItem("loggedInUser", JSON.stringify(adminUser)); // ✅ auto-login
  }
};
