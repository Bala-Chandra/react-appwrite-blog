import config from "../config.js";
import { Client, Account, ID } from "appwrite";

// const client = new Client()
//     .setEndpoint(config.appwrite.url)
//     .setProject(config.appwrite.projectId);

// const account = new Account(client);

// const user = await account.create({
//     userId: ID.unique(),
//     email: 'email@example.com',
//     password: 'password'
// });

export class AuthService {
  client = new Client();

  account = new Account(this.client);

  constructor() {
    this.client
      .setEndpoint(config.appwrite.url)
      .setProject(config.appwrite.projectId);

    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create({
        userId: ID.unique(),
        email,
        password,
        name,
      });
      if (userAccount) {
        // call another method
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.error("Error creating account: Create Account", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const session = await this.account.createEmailPasswordSession({
        email,
        password,
      });
      return session;
    } catch (error) {
      console.error("Error logging in: Login", error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      // Logged in
      const user = await this.account.get();
      return user;
    } catch (error) {
      // Not logged in
      console.error("Error getting current user: Get Current User", error);
    }
    return null;
  }
  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.error("Error logging out: Logout", error);
      throw error;
    }
  }
}

const authService = new AuthService();
export default authService;
