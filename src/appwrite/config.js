import conf from "../conf/conf.js";
import { Client, Databases, ID, Storage, Query  } from "appwrite";

export class Service {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.appwrite.url)
            .setProject(conf.appwrite.projectId);
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            const post = await this.databases.createDocument({
                databaseId: conf.appwrite.databaseId,
                collectionId: conf.appwrite.collectionId,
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
            const post = await this.databases.updateDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionId,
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
            await this.databases.deleteDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionId,
                slug
            );
            return true;
        } catch (error) {
            console.error("Appwrite Error: deletePost:", error);
        }
    }

    async getPost(slug) {
        try {
            const post = await this.databases.getDocument(
                conf.appwrite.databaseId,
                conf.appwrite.collectionId,
                slug
            );
            return post;
        } catch (error) {
            console.error("Appwrite Error: getPost:", error);
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            const posts = await this.databases.listDocuments(
                conf.appwrite.databaseId,
                conf.appwrite.collectionId,
                queries
            );
            return posts;
        } catch (error) {
            console.error("Appwrite Error: getPosts:", error);
        }
    }

    // file upload
    async uploadFile(file) {
        try { 
            return await this.storage.createFile({
                bucketId: conf.appwrite.bucketId,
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
                bucketId: conf.appwrite.bucketId,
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
                bucketId: conf.appwrite.bucketId,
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