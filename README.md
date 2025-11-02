# 🌸 Learnova - Language Learning Application

A beautiful, interactive web-based language learning platform with **MongoDB authentication** that helps users learn multiple languages through structured lessons and quizzes. Built with Node.js, Express, MongoDB, and vanilla JavaScript with a stunning pastel gradient UI.

![Language Learning](https://img.shields.io/badge/Languages-5-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/badge/Version-2.0.0-orange)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![Node.js](https://img.shields.io/badge/Backend-Node.js-brightgreen)

## 📋 Table of Contents

- [Features](#-features)
- [Supported Languages](#-supported-languages)
- [Demo](#-demo)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [How It Works](#-how-it-works)
- [Local Storage](#-local-storage)
- [Customization](#-customization)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Core Features
- **Multi-Language Support**: Learn Korean, Japanese, Chinese, French, and Spanish
- **Progressive Learning**: Three difficulty levels - Beginner, Intermediate, and Advanced
- **Interactive Lessons**: 5 comprehensive lessons per language covering:
  - Greetings
  - Numbers
  - Food
  - Colors
  - Animals
- **Quiz System**: Test your knowledge with interactive quizzes after each lesson
- **Real-time Scoring**: Instant feedback on quiz performance
- **Language Switching**: Switch between languages without losing progress

### User Experience
- **Beautiful UI**: Modern pastel gradient design with smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **User Authentication**: Secure signup/login system with JWT tokens
- **MongoDB Database**: All user data stored securely in MongoDB
- **Learning History**: Track all completed lessons with timestamps and scores (synced to database)
- **Badge System**: Earn badges for completing lessons with high scores (synced to database)
- **Persistent Storage**: User progress saved across devices and sessions

### Navigation
- **Intuitive Navbar**: Quick access to language switching, history, badges, and logout
- **Dropdown Menus**: Easy language selection from the navigation bar
- **Modal Windows**: Clean interface for viewing history and badges

## 🌍 Supported Languages

| Language | Flag | Lessons | Script |
|----------|------|---------|--------|
| Korean | 🇰🇷 | 5 | Hangul (안녕하세요) |
| Japanese | 🇯🇵 | 5 | Hiragana/Kanji (こんにちは) |
| Chinese | 🇨🇳 | 5 | Simplified Chinese (你好) |
| French | 🇫🇷 | 5 | Latin (Bonjour) |
| Spanish | 🇪🇸 | 5 | Latin (Hola) |

Each language includes:
- Native script with romanization
- 5 thematic lessons
- 5 vocabulary items per lesson
- Interactive quizzes

## 🎮 Demo

### Screenshots

**Login Screen**
```
Welcome to Learnova 🌷
[Enter your name]
[Login Button]
```

**Lesson View**
```
Korean - Lesson 1: Greetings
User: John | Language: Korean | Level: Beginner

Hello → 안녕하세요 (Annyeonghaseyo)

[Next] [Take Quiz]
```

**Quiz Interface**
```
Quiz Time 🎯
What is "Hello" in Korean?

[안녕하세요 (Annyeonghaseyo)]
[감사합니다 (Gamsahamnida)]
[안녕히 가세요 (Annyeonghi gaseyo)]
[네 (Ne)]
```

## 🚀 Installation

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **MongoDB Atlas** (Cloud - Recommended): [Free account](https://www.mongodb.com/cloud/atlas)
  - **Local MongoDB**: [Download here](https://www.mongodb.com/try/download/community)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/language-learner.git
   cd language-learner/Language-learner-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**

   **Option A: MongoDB Atlas (Cloud)**
   - Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a new cluster
   - Click "Connect" → "Connect your application"
   - Copy your connection string

   **Option B: Local MongoDB**
   - Install MongoDB on your system
   - Start MongoDB service:
     ```bash
     # Windows
     net start MongoDB
     
     # macOS/Linux
     sudo systemctl start mongod
     ```

4. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env
   ```
   
   Edit `.env` file with your settings:
   ```env
   # For MongoDB Atlas:
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/learnova?retryWrites=true&w=majority
   
   # For Local MongoDB:
   MONGODB_URI=mongodb://localhost:27017/learnova
   
   # Generate a secure JWT secret (use any random string)
   JWT_SECRET=your-super-secret-jwt-key-change-this
   
   # Server port (default: 3000)
   PORT=3000
   ```

5. **Start the server**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:3000
   ```

### 🎉 You're all set! Create an account and start learning!

## 📖 Usage

### Getting Started

1. **Create Account / Login**
   - **New User**: Click "Sign Up" button
     - Enter username (min 3 characters)
     - Enter email address
     - Create password (min 6 characters)
     - Confirm password
     - Click "Sign Up"
   - **Existing User**: Click "Login" button
     - Enter your email
     - Enter your password
     - Click "Login"

2. **Select Language**
   - Choose from 5 available languages
   - Click "Next" to continue

3. **Choose Level**
   - Select your proficiency level:
     - Beginner
     - Intermediate
     - Advanced
   - Click "Start Lesson"

4. **Learn**
   - Read through vocabulary items
   - Click "Next" to see more items
   - Click "Take Quiz" when ready

5. **Take Quiz**
   - Answer questions about the vocabulary
   - Get instant feedback
   - View your score at the end
   - Progress automatically saved to your account

6. **Continue Learning**
   - Click "Continue to Next Lesson"
   - Complete all 5 lessons per language
   - Earn badges for high scores!
   - All progress synced to MongoDB database

### Navigation Features

**Language Switcher** (Navbar)
- Switch languages anytime without losing progress
- Dropdown menu with all available languages

**History** (📚 Button)
- View all completed lessons
- See scores and timestamps
- Clear history if needed

**Badges** (🏅 Button)
- View earned badges
- Badges awarded for high quiz scores
- Clear badges if needed

**Logout** (🚪 Button)
- Logout and restart the application
- Confirmation prompt before logout

## 📁 Project Structure

```
language-learner/
│
├── server.js           # Express server with MongoDB connection
├── package.json        # Node.js dependencies and scripts
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore rules
├── index.html          # Main HTML structure with auth pages
├── style.css           # Styling and animations
├── script.js           # Frontend logic with API integration
└── README.md           # Documentation (this file)
```

### File Descriptions

**Backend Files**

**server.js** (~300 lines)
- Express.js server setup
- MongoDB connection with Mongoose
- User authentication (signup/login) with JWT
- RESTful API endpoints for user data
- Password hashing with bcrypt
- Protected routes with JWT middleware
- History and badge management APIs

**package.json**
- Node.js dependencies (Express, Mongoose, JWT, bcrypt, etc.)
- npm scripts for running the server
- Project metadata

**.env.example**
- Template for environment variables
- MongoDB connection string
- JWT secret key configuration

**Frontend Files**

**index.html** (~150 lines)
- Semantic HTML5 structure
- Authentication pages (signup/login)
- Navigation bar with dropdowns
- Multiple page sections (auth, language selection, level selection, lesson, quiz)
- Modal windows for history and badges
- Responsive meta tags

**script.js** (~730 lines)
- Lesson data for all 5 languages
- Authentication functions (signup/login/logout)
- API integration with fetch
- JWT token management
- Application state management
- UI rendering functions
- Quiz logic with randomized options
- Database-synced history and badges

**style.css** (~210 lines)
- CSS custom properties for theming
- Pastel gradient backgrounds
- Authentication page styling
- Responsive design with media queries
- Smooth animations and transitions
- Modal styling
- Hover effects with glow
- Error/success message styling

## 🛠️ Technologies Used

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database for user data
- **Mongoose**: MongoDB object modeling
- **JWT (jsonwebtoken)**: Secure authentication tokens
- **bcryptjs**: Password hashing and security
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend
- **HTML5**: Semantic markup with authentication forms
- **CSS3**: Modern styling with gradients, animations, and flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript with async/await and fetch API

### Design
- **Color Scheme**: Pastel gradients (#ffd6e7, #e6d0ff, #ffe2cc)
- **Typography**: Poppins font family (via system fonts)
- **Icons**: Unicode emojis for visual appeal

### Security
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Protected API Routes**: Middleware authentication
- **HTTPS Ready**: Production-ready security

### Database Schema
- **User Model**: Username, email, hashed password, history array, badges array
- **History Entries**: Language, level, lesson, score, timestamp
- **Badges**: String array of earned achievements

### Features
- **RESTful API**: Clean API design with proper HTTP methods
- **Responsive Design**: Mobile-first approach with media queries
- **CSS Variables**: Maintainable theming system
- **Backdrop Filter**: Modern glass-morphism effects
- **Error Handling**: Comprehensive error messages and validation

## 🔧 How It Works

### Application Flow

```
Signup/Login (MongoDB Auth) → Language Selection → Level Selection → Lessons → Quiz → Next Lesson
       ↓                                                                              ↓
   JWT Token Stored                                                    History & Badges (Synced to DB)
```

### Authentication Flow

1. **Signup**: User creates account → Password hashed with bcrypt → Saved to MongoDB → JWT token generated
2. **Login**: User enters credentials → Password verified → JWT token generated → User data loaded from DB
3. **Protected Routes**: Every API request includes JWT token → Server validates → Access granted/denied
4. **Logout**: Token removed from localStorage → User redirected to auth page

### Lesson Structure

Each lesson contains:
```javascript
{
  title: "Lesson 1: Greetings",
  content: [
    "English → Native Script (Romanization)",
    // 5 vocabulary items
  ]
}
```

### Quiz Generation

1. Extract vocabulary from current lesson
2. Parse English and native translations
3. Generate question from English word
4. Create options from all lesson vocabulary
5. Shuffle options randomly
6. Check user answer against correct translation

### Scoring System

- **Quiz Score**: 1 point per correct answer
- **Badge Criteria**: Score ≥ (Lesson Length - 1)
- **History Entry**: Records user, language, level, lesson, score, and timestamp

## 💾 Data Storage

### MongoDB Database

All user data is stored in MongoDB with the following structure:

**User Collection**
```javascript
{
  _id: ObjectId("..."),
  username: "john_doe",
  email: "john@example.com",
  password: "$2a$10$...", // Hashed with bcrypt
  createdAt: ISODate("2024-01-15T10:30:00.000Z"),
  history: [
    {
      language: "Korean",
      level: "Beginner",
      lesson: "Lesson 1: Greetings",
      score: 5,
      timestamp: ISODate("2024-01-15T10:35:00.000Z")
    }
  ],
  badges: [
    "Korean - Lesson 1: Greetings",
    "Japanese - Lesson 2: Numbers"
  ]
}
```

### API Endpoints

**Authentication**
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/user/profile` - Get user profile (protected)

**User Data**
- `POST /api/user/history` - Add history entry (protected)
- `POST /api/user/badges` - Add badge (protected)
- `DELETE /api/user/history` - Clear history (protected)
- `DELETE /api/user/badges` - Clear badges (protected)

### Data Management

- **Automatic Sync**: Progress saved to database after each quiz
- **Real-time Updates**: History and badges synced immediately
- **Cross-device Access**: Login from any device to access your data
- **Secure Storage**: Passwords hashed, JWT tokens for authentication
- **Data Persistence**: All data stored permanently in MongoDB

## 🎨 Customization

### Adding New Languages

1. Open `script.js`
2. Add new language object to `lessons`:

```javascript
const lessons = {
  // ... existing languages
  German: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → Hallo",
        "Goodbye → Auf Wiedersehen",
        // ... more items
      ]
    },
    // ... more lessons
  ]
};
```

3. Update `index.html` dropdown:

```html
<li onclick="switchLanguage('German')">🇩🇪 German</li>
```

### Customizing Colors

Edit CSS variables in `style.css`:

```css
:root {
  --accent1: #ff9ecb;    /* Primary accent */
  --accent2: #ff6fb5;    /* Secondary accent */
  --muted: rgba(255,255,255,0.15);
  --panel: rgba(255,255,255,0.12);
  --glass: rgba(255,255,255,0.18);
  --text: #2b2b2b;       /* Text color */
}
```

### Adding More Lessons

Simply add more lesson objects to any language array:

```javascript
Korean: [
  // ... existing 5 lessons
  {
    title: "Lesson 6: Family",
    content: [
      "Mother → 어머니 (Eomeoni)",
      "Father → 아버지 (Abeoji)",
      // ... more items
    ]
  }
]
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### Ways to Contribute

1. **Add New Languages**: Expand the language library
2. **Improve Lessons**: Add more vocabulary or lessons
3. **Fix Bugs**: Report or fix issues
4. **Enhance UI**: Improve design and user experience
5. **Add Features**: Implement new functionality

### Contribution Steps

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use meaningful variable names
- Comment complex logic
- Follow existing code structure
- Test thoroughly before submitting

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 Learnova

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 🙏 Acknowledgments

- Unicode Consortium for emoji support
- All language learners who inspired this project
- Open source community for best practices

## 📞 Contact & Support

- **Issues**: Report bugs via GitHub Issues
- **Questions**: Open a discussion on GitHub
- **Updates**: Watch the repository for new features

## 🧪 Testing the API

You can test the API endpoints using tools like Postman or curl:

### Example: Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Example: Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Example: Get Profile (with token)
```bash
curl -X GET http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## 🚀 Deployment

### Deploy to Heroku

1. Create a Heroku account and install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI="your-mongodb-atlas-uri"
   heroku config:set JWT_SECRET="your-secret-key"
   ```
5. Deploy: `git push heroku main`

### Deploy to Railway/Render

1. Connect your GitHub repository
2. Set environment variables in dashboard
3. Deploy automatically on push

### Environment Variables for Production

Make sure to set these in your hosting platform:
- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A strong random secret key
- `PORT` - Usually set automatically by the platform

## 🗺️ Roadmap

Future enhancements planned:

- [ ] Audio pronunciation for vocabulary
- [ ] More languages (German, Italian, Portuguese, etc.)
- [ ] Advanced lessons with sentences
- [ ] Spaced repetition system
- [ ] Progress charts and statistics
- [ ] Export/import learning data
- [ ] Dark mode toggle
- [ ] Offline support with Service Workers
- [ ] Social features (share progress)
- [ ] Gamification (streaks, levels, achievements)
- [ ] Email verification for signup
- [ ] Password reset functionality
- [ ] User profile customization
- [ ] Leaderboard system

---

**Made with ❤️ for language learners worldwide**

*Start your language learning journey today with Learnova! 🌸*