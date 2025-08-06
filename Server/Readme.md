# Crowdsourced Review Platform (Backend)

This is the backend API for a **Crowdsourced Review Platform** where users can browse businesses, post reviews, rate businesses on various criteria (Quality, Service, Value), and upload images. Admin users can approve/reject reviews before they are published.

---

## 🏗️ Tech Stack
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (Image Upload)
- Bcrypt (Password Hashing)

---

## 📁 Project Structure
/config
db.js # MongoDB connection
cloudinary.js # Cloudinary configuration
/controllers
authController.js # Login & Register API
businessController.js# CRUD for Businesses
reviewController.js # Submit & Approve Reviews
/models
User.js
Business.js
Review.js
/routes
authRoutes.js
businessRoutes.js
reviewRoutes.js
server.js # Express Server Entry Point
```
/config
db.js # MongoDB connection
cloudinary.js # Cloudinary configuration
/controllers
authController.js # Login & Register API
businessController.js# CRUD for Businesses
reviewController.js # Submit & Approve Reviews
/models
User.js
Business.js
Review.js
/routes
authRoutes.js
businessRoutes.js
reviewRoutes.js
server.js # Express Server Entry Point

markdown
Copy
Edit

---

## 🔑 Features Implemented
1. **User Authentication (JWT)**
    - Register / Login.
    - Roles: `user` / `admin`.

2. **Business Management**
    - Add Business (By Admin).
    - Browse Businesses (GET).

3. **Review System**
    - Submit Review with Ratings & Image Upload.
    - Reviews saved with status = `pending`.
    - Admin Approval Workflow.
    - After approval, Business average rating is recalculated.

4. **Cloudinary Image Uploads**
    - Review images are uploaded to Cloudinary.

---

## 🛠️ Installation & Setup
```bash
git clone https://github.com/your-repo/review-platform-backend.git
cd review-platform-backend
npm install

 Environment Variables (.env)
 PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

Run server 
npm run dev


📚 API Endpoints
🔐 Auth
POST /api/auth/register → User Registration

POST /api/auth/login → User Login (returns JWT Token)

🏬 Businesses
POST /api/businesses → Add Business (Admin Only)

GET /api/businesses → Get All Businesses

📝 Reviews
POST /api/reviews → Submit a Review (User)

GET /api/reviews/pending → Get All Pending Reviews (Admin)

PUT /api/reviews/:id/approve → Approve Review (Admin)

DELETE /api/reviews/:id/reject → Reject Review (Admin)


Models 

username: String,
email: String (unique),
password: String (hashed),
role: { type: String, enum: ['user', 'admin'], default: 'user' }

Buissness
name: String,
category: String,
location: String,
description: String,
images: [String],
averageRating: Number,
totalReviews: Number


Review
businessId: mongoose.ObjectId,
userId: mongoose.ObjectId,
ratings: { quality: Number, service: Number, value: Number },
comment: String,
image: String,
status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }


Workflow 
1. User Registers & Logs In → Receives JWT Token.

2. Admin Adds Business.

3. User Browses Businesses & Submits Review → Status = Pending.

4. Admin Reviews Pending Reviews → Approves/Rejects.

5. Approved reviews are displayed on the Business Detail Page.

6. Average Ratings auto-updated after approval.

🛡️ Authentication & Authorization
All POST/PUT/DELETE routes are JWT Protected.

Admin only actions are protected by role-based access.


🔗 Cloudinary Integration
Images uploaded via frontend are sent to Cloudinary.

Uploaded image URL is stored in Review model.


