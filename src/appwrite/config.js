import config from "../config.js";
import { Client, Databases, ID, Storage, Query  } from "appwrite";

export class Service {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(config.appwrite.url)
            .setProject(config.appwrite.projectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            const post = await this.databases.createRow({
                databaseId: config.appwrite.databaseId,
                collectionId: config.appwrite.collectionId,
                documentId: slug,// or ID.unique(),
                data: {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                },

        });
            return post;
        } catch (error) {
            console.error("Appwrite Error: createPost:", error);
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            const post = await this.databases.updateRow(
                config.appwrite.databaseId,
                 config.appwrite.collectionId,
                 slug,
                {
                    title,
                    content,
                    featuredImage,
                    status
                }
            );
            return post;
        } catch (error) {
            console.error("Appwrite Error: updatePost:", error);
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteRow(
                config.appwrite.databaseId,
                config.appwrite.collectionId,
                slug
            );
            return true;
        } catch (error) {
            console.error("Appwrite Error: deletePost:", error);
        }
    }

    async getPost(slug) {
        try {
            const post = await this.databases.getRow(
                config.appwrite.databaseId,
                config.appwrite.collectionId,
                slug
            );
            return post;
        } catch (error) {
            console.error("Appwrite Error: getPost:", error);
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            const posts = await this.databases.listRows(
                config.appwrite.databaseId,
                config.appwrite.collectionId,
                queries
            );
            return posts.documents;
        } catch (error) {
            console.error("Appwrite Error: getPosts:", error);
        }
    }

    // file upload
    async uploadFile(file) {
        try { 
            return await this.storage.createFile({
                bucketId: config.appwrite.bucketId,
                fileId: ID.unique(),
                file
        });
        } catch (error) {
            console.error("Appwrite Error: uploadFile:", error);
        }
    } 
    
    async deleteFile(fileId) {
        try {
             await this.storage.deleteFile({
                bucketId: config.appwrite.bucketId,
                fileId
            });
            return true;
        } catch (error) {
            console.error("Appwrite Error: deleteFile:", error);
        }
    }

    async getFilePreview(fileId) {
        try {
            const filePreview = await this.storage.getFilePreview({
                bucketId: config.appwrite.bucketId,
                fileId
            });
            return filePreview;
        } catch (error) {
            console.error("Appwrite Error: getFilePreview:", error);
        }
    }
}

const service = new Service();
export default service;