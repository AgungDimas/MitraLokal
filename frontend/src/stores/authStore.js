import { defineStore } from "pinia";
import { ref, computed } from "vue";
import axios from "axios";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);
  const token = ref(localStorage.getItem("token") || null);
  const allUsers = ref([]);
  const API_URL = "http://localhost:3000/api";

  const isLoggedIn = computed(() => user.value !== null);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });
      user.value = response.data.user;
      token.value = response.data.token;
      localStorage.setItem("user", JSON.stringify(user.value));
      localStorage.setItem("token", token.value);
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || "Server error" };
    }
  };

  const loginWithGoogle = (userData, serverToken) => {
    user.value = {
      id: userData.id,
      username: userData.username || userData.name,
      email: userData.email,
      avatar: userData.avatar || userData.picture,
      role: userData.role || "user",
    };
    token.value = serverToken;
    localStorage.setItem("user", JSON.stringify(user.value));
    localStorage.setItem("token", token.value);
  };

  const fetchAllUsers = async () => {
    try {
        const res = await axios.get(`${API_URL}/users`);
        allUsers.value = res.data;
    } catch (err) { console.error("Gagal ambil user:", err); }
  };

  const loadUser = () => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) user.value = JSON.parse(savedUser);
  };

  const logout = () => {
    user.value = null; token.value = null;
    localStorage.removeItem("user"); localStorage.removeItem("token");
  };

  return { user, token, isLoggedIn, login, loginWithGoogle, loadUser, logout, allUsers, fetchAllUsers };
});
