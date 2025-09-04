# URL Shortener

A simple URL Shortener application that takes long URLs and generates short, easy-to-share links. This project is useful for creating clean, manageable links with optional tracking features.
It will also give us time stamp of the user and place from which user entered the link and the original link of the  shortened link
## 🚀 Features
- Convert long URLs into short, user-friendly links  
- Redirect users to the original URL when visiting a short link  
- Option to track the number of times a link is clicked  
- REST API for creating and retrieving shortened URLs  
- Simple and easy-to-use interface  

## 🛠️ Tech Stack
- **Backend**: Node.js / Express (or any framework you used)  
- **Database**: MongoDB / MySQL / SQLite (based on your project)  
- **Frontend**: React / HTML-CSS / Any UI library (if applicable)  

## 📂 Project Structure
```

├── frontend/        # UI code (if you built a frontend)  
├── README.md        # Project documentation  
└── package.json     # Dependencies and scripts  
```

## ⚡ Installation & Setup
1. Clone this repository  
   ```bash
   git clone https://github.com/your-username/url-shortener.git
   cd url-shortener
   ```  
2. Install dependencies  
   ```bash
   npm install
   ```  
3. Run the server  
   ```bash
   npm start
   ```  
4. Open your browser and navigate to  
   ```
   http://localhost:5000
   ```  

## 📌 API Endpoints
- **POST** `/api/shorten` → Create a short URL  
- **GET** `/:shortId` → Redirect to the original URL  
- **GET** `/api/stats/:shortId` → Get stats for a shortened URL  

## Demo
<img width="1366" height="768" alt="Screenshot (120)" src="https://github.com/user-attachments/assets/2b57a545-37a5-4984-b465-12cf354e559a" />

## 🎯 Future Enhancements
- Add user authentication  
- Custom short link names  
- QR code generation for short links  
- Dashboard with detailed analytics  

## 🤝 Contributing
Contributions are welcome! Feel free to fork this repo and submit a pull request.  

## 📜 License
This project is licensed under the MIT License.
