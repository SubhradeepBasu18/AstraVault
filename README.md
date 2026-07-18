# ☁️ AstraVault — Personal Cloud Storage Platform

AstraVault is a modern cloud storage application that allows users to securely upload, store, preview, download, and manage their files. Built with a scalable architecture inspired by real-world cloud storage systems, AstraVault uses AWS S3 for object storage, MongoDB for metadata management, and Clerk for authentication.

The goal of AstraVault is to understand and implement the core concepts behind cloud storage platforms like Google Drive and Dropbox.

---

## 🚀 Features

### 🔐 Authentication
- Secure user authentication using Clerk
- User-specific file isolation
- Persistent user metadata synchronization

### 📤 File Upload
- Upload files directly to AWS S3 using pre-signed URLs
- Secure client-to-cloud upload flow
- Metadata stored separately in MongoDB
- Storage quota validation before upload

### 📁 File Management
- View uploaded files
- File metadata tracking:
  - Original filename
  - File type
  - File size
  - Upload timestamp
- Download files securely
- Preview supported file types

### 🗑️ Trash System
- Soft delete architecture using `isDeleted` flag
- Files are hidden from normal views while remaining recoverable
- Designed for future restore functionality

### ☁️ Cloud Storage Architecture
- AWS S3 handles actual file storage
- MongoDB stores file metadata
- Presigned URLs prevent exposing AWS credentials

---

# 🏗️ Architecture

```
                User
                 |
                 |
              Next.js
                 |
        -------------------
        |                 |
     Clerk Auth       API Routes
                          |
          ------------------------------
          |                            |
       MongoDB                      AWS S3
    (Metadata)                  (File Storage)

```

### Upload Flow

```
1. User selects a file
          |
          v
2. Request upload URL from backend
          |
          v
3. Backend generates S3 presigned URL
          |
          v
4. Client uploads directly to S3
          |
          v
5. Metadata saved in MongoDB
```

This approach avoids sending large files through the application server and improves scalability.

---

# 🛠️ Tech Stack

## Frontend
- Next.js
- React
- Tailwind CSS

## Backend
- Next.js API Routes
- Node.js

## Authentication
- Clerk

## Database
- MongoDB
- Mongoose ODM

## Storage
- AWS S3

---

# 📂 Project Structure

```
AstraVault
│
├── app
│   ├── api
│   │   ├── upload-url
│   │   ├── files
│   │   └── download
│   │
│   ├── files
│   └── layout.js
│
├── components
│   ├── UploadModal.jsx
│   ├── StorageGauge.jsx
│   ├── AppShell.jsx
│   └── Sidebar.jsx
│
├── models
│   ├── User.js
│   └── File.js
│
├── lib
│   ├── mongodb.js
│   └── s3.js
│
└── README.md
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/AstraVault.git

cd AstraVault
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Environment Variables

Create a `.env.local` file:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# MongoDB
MONGODB_URI=

# AWS S3
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_BUCKET_NAME=
```

---

## 4. Run Development Server

```bash
npm run dev
```

Application will run at:

```
http://localhost:3000
```

---

# 🔒 Security Design

AstraVault follows several security practices:

- AWS credentials never exposed to clients
- Files uploaded using temporary signed URLs
- Every file request validates ownership
- User data isolation using Clerk user IDs
- Metadata and storage separated

---

# 🧠 Engineering Concepts Implemented

This project helped implement practical concepts including:

- Cloud object storage
- Pre-signed URL architecture
- Authentication workflows
- Database modeling
- File metadata management
- Soft deletion patterns
- REST API design
- Secure file access control

---

# 🔮 Future Improvements

Planned features:

- [ ] Folder management
- [ ] File sharing with permissions
- [ ] Public share links
- [ ] Trash restore functionality
- [ ] Background file processing
- [ ] File compression
- [ ] Image/video thumbnail generation
- [ ] Storage analytics dashboard
- [ ] Redis caching
- [ ] Upload progress tracking
- [ ] Large file multipart uploads

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit changes

```bash
git commit -m "Add new feature"
```

4. Push changes

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 👨‍💻 Author

**Subhradeep Basu**

Built as a learning project to explore cloud storage architecture and backend engineering concepts.

---

⭐ If you found this project interesting, consider giving it a star!