# Smart Collection System

A complete debt collection platform with email verification system, designed to run on GitHub Pages.

## 🌐 Live Demo

This system runs completely on GitHub Pages without any server dependencies!

## ✨ Features

- **🔐 User Authentication** - Complete login and registration system
- **📧 Email Verification** - 6-digit verification code system
- **📊 User Dashboard** - Personal account management
- **💾 Local Storage** - Data persistence without database
- **📱 Responsive Design** - Works on all devices
- **🌐 GitHub Pages Ready** - No server required

## 🚀 Quick Start

1. **Clone this repository**
2. **Upload to GitHub**
3. **Enable GitHub Pages**
4. **Access your live website!**

## 📁 File Structure

```
├── index.html          # Main application (all-in-one)
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## 🔧 How It Works

### Registration Process
1. User fills registration form
2. System generates 6-digit verification code
3. User copies email template and sends manually
4. User enters verification code
5. Account is created and verified

### Login Process
1. User enters email and password
2. System checks localStorage for user data
3. If verified, user is logged in
4. Dashboard shows user information

### Data Storage
- All user data is stored in browser's localStorage
- No external database required
- Data persists between sessions

## 📧 Email Verification

The system generates email templates that users can copy and send manually:

```
Subject: Email Verification Code

Dear User,

Your verification code for Smart Collection System is:

123456

This code will expire in 10 minutes.

Please enter this code on the website to complete your registration.

Best regards,
Smart Collection System
```

## 🌐 GitHub Pages Deployment

1. **Create GitHub Repository**
2. **Upload Files**
3. **Go to Settings > Pages**
4. **Select Source: Deploy from a branch**
5. **Choose main branch**
6. **Save**

Your site will be available at: `https://yourusername.github.io/repository-name`

## 🎯 Usage

1. **Register** - Create new account with email verification
2. **Login** - Access existing account
3. **Dashboard** - View account information
4. **Logout** - End session

## 🔒 Security Features

- Password validation (minimum 6 characters)
- Email format validation
- Verification code expiration (10 minutes)
- Attempt limit (3 tries per code)
- Secure localStorage data handling

## 📱 Responsive Design

- Mobile-friendly interface
- Touch-optimized buttons
- Adaptive layouts
- Cross-browser compatibility

## 🛠️ Customization

The system is built with vanilla HTML, CSS, and JavaScript, making it easy to customize:

- **Colors**: Modify CSS variables
- **Layout**: Adjust container styles
- **Features**: Add new functionality
- **Branding**: Update logos and text

## 📄 License

MIT License - Feel free to use and modify for your projects.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request

## 📞 Support

For issues and questions, please create an issue in the GitHub repository.

---

**Built with ❤️ for GitHub Pages**