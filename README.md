# 🌿 NatureMama Heritage

A modern, elegant e-commerce website for NatureMama Heritage - showcasing natural food supplements from the French Alps with an AI-powered shopping assistant.

![React](https://img.shields.io/badge/React-19.2.4-blue)
![AWS Amplify](https://img.shields.io/badge/AWS-Amplify-orange)
![Amazon Bedrock](https://img.shields.io/badge/Amazon-Bedrock-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🏠 Home Page
- Full-screen hero video with overlay
- Animated statistics banner
- Mission statement highlighting French Alps heritage
- Customer testimonials carousel
- Newsletter signup form

### 📖 Our History
- Company origin story (founded 2023)
- Visual timeline with milestones
- Family passion photo cards with hover effects
- Smooth scroll animations

### 🛍️ Our Products
- Four product lines: Vitality, Serenity, Immunity, Children's
- Interactive product cards with hover effects
- Add to cart functionality with quantity management
- Price range: €25-€45 per month
- European organic certification badges

### 🌱 Our Commitments
- Sustainability initiatives (1% revenue to biodiversity)
- 100% recyclable packaging
- Reforestation programs
- Mission-Driven Company certification

### 🛒 Shopping Cart
- View cart items with quantities
- Update quantities or remove items
- Calculate totals
- Proceed to checkout

### 🤖 AI Shopping Assistant (NEW!)
- Powered by Amazon Nova Pro via Bedrock
- Natural conversation in multiple languages
- Product recommendations based on needs
- Add/remove items from cart with voice commands
- Bulk quantity additions ("add 3 gummies")
- Navigate to cart or products page
- Floating chat bubble with elegant design

### 🎨 Design Features
- Minimalist, elegant design
- Natural color palette (greens, earth tones)
- Smooth animations with Framer Motion
- Fully responsive (mobile, tablet, desktop)
- Accessible navigation
- Modern UI/UX patterns

## 🚀 Quick Start

### For Local Development (No AI Chatbot)

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm start
```

3. **Open browser:**
Visit [http://localhost:3000](http://localhost:3000)

📚 **Detailed local setup:** See [LOCAL-SETUP-GUIDE.md](./LOCAL-SETUP-GUIDE.md)

### For Full Deployment (With AI Chatbot)

The AI shopping assistant requires AWS Amplify Gen 2 and Amazon Bedrock setup.

**Quick deployment (5 steps):**
```bash
# 1. Install dependencies
npm install

# 2. Configure AWS credentials
aws configure

# 3. Bootstrap CDK (one-time)
npx cdk bootstrap aws://ACCOUNT-ID/REGION

# 4. Enable Nova Pro in Bedrock Console

# 5. Deploy sandbox
npx ampx sandbox
```

📚 **Complete deployment guide:** See [DEPLOYMENT.md](./DEPLOYMENT.md)  
⚡ **Fast setup:** See [QUICKSTART.md](./QUICKSTART.md)

## 🌐 Deploy to AWS Amplify

### Development Sandbox (Recommended for Testing)

```bash
# Start Amplify sandbox with hot-reload
npx ampx sandbox
```

This creates a personal cloud sandbox with:
- AppSync GraphQL API with API key auth
- Bedrock integration for AI chatbot
- Auto-generated `amplify_outputs.json`

### Production Deployment

#### Method 1: Amplify Console (Easiest)

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
3. Click "New app" → "Host web app"
4. Connect your repository
5. Amplify auto-detects settings from `amplify.yml`
6. Click "Save and deploy"

#### Method 2: CLI Pipeline Deploy

```bash
npx ampx pipeline-deploy --branch main
```

📚 **Complete deployment guide:** See [DEPLOYMENT.md](./DEPLOYMENT.md)  
⚡ **Quick reference:** See [QUICKSTART.md](./QUICKSTART.md)

## 📁 Project Structure

```
naturemama-heritage/
├── amplify/                    # Amplify Gen 2 backend
│   ├── backend.ts             # Backend configuration
│   └── data/
│       ├── resource.ts        # GraphQL schema & auth
│       ├── chatWithAssistant.js  # Bedrock resolver
│       └── bedrock-datasource.ts # HTTP data source
├── public/                    # Static files
├── src/
│   ├── components/           # Reusable components
│   │   ├── Navbar.js/css
│   │   ├── Footer.js/css
│   │   └── ChatBot.js/css    # AI assistant
│   ├── pages/               # Page components
│   │   ├── Home.js/css
│   │   ├── History.js/css
│   │   ├── Products.js/css
│   │   ├── Commitments.js/css
│   │   └── Cart.js/css
│   ├── App.js               # Main app with cart state
│   ├── App.css              # Global styles
│   └── index.js             # Entry point + Amplify config
├── amplify.yml              # Amplify build config
├── amplify_outputs.json     # Generated API config
├── package.json             # Dependencies
├── DEPLOYMENT.md            # Full deployment guide
├── QUICKSTART.md            # Fast setup guide
├── LOCAL-SETUP-GUIDE.md     # Local development guide
├── DESIGN-GUIDE.md          # Design system docs
├── BUSINESS-ALIGNMENT.md    # Business plan alignment
└── README.md               # This file
```

## 🎨 Customization

### Change Brand Colors
Edit `src/App.css`:
```css
:root {
  --primary-color: #2d5016;    /* Main green */
  --secondary-color: #8b9474;  /* Light green */
  --accent-color: #c9a961;     /* Gold accent */
}
```

### Update Products
Edit the `products` array in `src/pages/Products.js`

### Modify Timeline
Edit the `timeline` array in `src/pages/About.js`

### Replace Videos
Update YouTube embed URLs in:
- `src/pages/Home.js`
- `src/pages/About.js`

### Change Hero Video
Replace video source in `src/pages/Home.js`:
```javascript
<source src="YOUR_VIDEO_URL.mp4" type="video/mp4" />
```

## 🛠️ Technologies Used

### Frontend
- **React 19.2.4** - UI framework
- **React Router DOM 7.13.1** - Navigation
- **Framer Motion 12.34.3** - Animations
- **React Icons 5.5.0** - Icon library
- **CSS3** - Custom styling with design system

### Backend & AI
- **AWS Amplify Gen 2** - Backend infrastructure
- **Amazon Bedrock** - AI model hosting
- **Amazon Nova Pro** - Large language model
- **AWS AppSync** - GraphQL API
- **AWS CDK** - Infrastructure as code

### Development
- **tsx** - TypeScript executor
- **Create React App** - Build tooling

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Available Scripts

- `npm start` - Run development server
- `npm build` - Create production build
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## 📝 To-Do / Future Enhancements

- [x] Shopping cart functionality
- [x] AI-powered shopping assistant
- [ ] Integrate payment gateway (Stripe/PayPal)
- [ ] Add user authentication (Amplify Auth)
- [ ] Implement product search
- [ ] Add product reviews
- [ ] Set up email backend for newsletter
- [ ] Add blog section
- [ ] Implement inventory management
- [ ] Multi-language support (chatbot already supports it!)
- [ ] Set up analytics (Google Analytics)
- [ ] Order history and tracking
- [ ] Subscription management

## 🤝 Contributing

This is a custom project for NatureMama Heritage. For modifications or suggestions, please contact the development team.

## 📄 License

© 2024 NatureMama Heritage. All rights reserved.

## 📞 Support

For questions or issues:
- Email: hello@naturemama.com
- Phone: +1 (555) 123-4567

## 🙏 Acknowledgments

- Built with Create React App
- Hosted on AWS Amplify
- Icons by React Icons
- Animations by Framer Motion
- Sample images from Unsplash
- Sample videos from Mixkit

---

**Made with 💚 for a sustainable future**
