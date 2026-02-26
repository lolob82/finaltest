# 🚀 Local Setup Guide - View Your Website Before Publishing

Follow these steps to run your NatureMama Heritage website on your local machine.

---

## ✅ Prerequisites Check

Before starting, ensure you have:

### 1. Node.js Installed
Check if Node.js is installed:
```bash
node --version
```

**Expected output:** `v14.0.0` or higher (e.g., `v18.17.0`, `v20.10.0`)

**If not installed:**
- Visit https://nodejs.org/
- Download the LTS (Long Term Support) version
- Run the installer
- Restart your terminal after installation

### 2. npm Installed
Check if npm is installed (comes with Node.js):
```bash
npm --version
```

**Expected output:** `6.0.0` or higher (e.g., `9.8.1`, `10.2.3`)

---

## 📋 Step-by-Step Setup

### Step 1: Open Terminal/Command Prompt

**macOS:**
- Press `Cmd + Space`
- Type "Terminal"
- Press Enter

**Windows:**
- Press `Win + R`
- Type "cmd" or "powershell"
- Press Enter

**Linux:**
- Press `Ctrl + Alt + T`

### Step 2: Navigate to Project Directory

```bash
cd naturemama-heritage
```

**Verify you're in the right directory:**
```bash
pwd
```
You should see a path ending with `/naturemama-heritage`

**Or list files to confirm:**
```bash
ls
```
You should see: `package.json`, `src`, `public`, `README.md`, etc.

### Step 3: Install Dependencies

This downloads all required packages (React, React Router, Framer Motion, etc.):

```bash
npm install
```

**What to expect:**
- Process takes 1-3 minutes
- You'll see a progress bar
- Hundreds of packages will be downloaded
- A `node_modules` folder will be created

**If you see warnings:** That's normal! Warnings are okay, errors are not.

**If you see errors:**
```bash
# Try clearing cache and reinstalling
rm -rf node_modules package-lock.json
npm install
```

### Step 4: Start Development Server

```bash
npm start
```

**What happens:**
- Webpack compiles your React app
- Development server starts on port 3000
- Your default browser opens automatically
- You'll see: "Compiled successfully!"

**Expected terminal output:**
```
Compiled successfully!

You can now view naturemama-heritage in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.1.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully
```

### Step 5: View Your Website

Your browser should automatically open to:
```
http://localhost:3000
```

**If it doesn't open automatically:**
- Manually open your browser
- Type `http://localhost:3000` in the address bar
- Press Enter

---

## 🎨 What You Should See

### Home Page (/)
- Full-screen video playing automatically
- "NatureMama Heritage" hero text
- Animated statistics (counting up)
- Mission section with icons
- YouTube video embed
- Customer testimonials carousel
- Newsletter signup form

### Navigation
Click the menu items to test:
- **Home** - Main landing page
- **Products** - Product grid with quiz button
- **About** - Company timeline and locations
- **Contact** - Contact form

---

## 🔧 Troubleshooting

### Problem: "npm: command not found"
**Solution:** Node.js is not installed. Go back to Prerequisites Step 1.

### Problem: "Port 3000 is already in use"
**Solution:** Another app is using port 3000.

**Option A - Stop the other app:**
```bash
# Find what's using port 3000
lsof -i :3000

# Kill the process (replace PID with actual number)
kill -9 PID
```

**Option B - Use a different port:**
```bash
PORT=3001 npm start
```
Then visit `http://localhost:3001`

### Problem: "Module not found" errors
**Solution:** Dependencies not installed properly.
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Problem: Blank white page
**Solution:** Check browser console for errors.
- Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
- Look at Console tab
- Share any red error messages

### Problem: Videos not loading
**Solution:** This is normal! The placeholder video URLs need internet connection. The site structure works fine.

### Problem: "EACCES" permission errors
**Solution:** Run with sudo (macOS/Linux):
```bash
sudo npm install
```

Or fix npm permissions:
```bash
sudo chown -R $USER ~/.npm
```

---

## 🎯 Testing Checklist

Once the site loads, test these features:

- [ ] Home page loads with video
- [ ] Navigation menu works (click each link)
- [ ] Mobile menu works (resize browser to < 768px width)
- [ ] Statistics animate on scroll
- [ ] Testimonials carousel auto-rotates
- [ ] Product quiz opens when clicked
- [ ] Product images enlarge when clicked
- [ ] Timeline appears on About page
- [ ] Map loads on About page
- [ ] Contact form accepts input
- [ ] Footer links are visible
- [ ] Page is responsive (resize browser window)

---

## 🛑 Stopping the Development Server

When you're done testing:

1. Go back to your terminal
2. Press `Ctrl + C`
3. Confirm with `Y` if prompted

The server will stop and you'll return to the command prompt.

---

## 🔄 Making Changes

The development server has **hot reload** enabled:

1. Keep `npm start` running
2. Edit any file in `src/` folder
3. Save the file
4. Browser automatically refreshes with changes
5. No need to restart the server!

**Try it:**
- Open `src/pages/Home.js`
- Change the hero text: `<h1>NatureMama Heritage</h1>`
- Save the file
- Watch the browser update instantly!

---

## 📱 Testing on Mobile Devices

### Option 1: Browser DevTools
1. Press `F12` to open DevTools
2. Click the device icon (toggle device toolbar)
3. Select a device (iPhone, iPad, etc.)
4. Test responsiveness

### Option 2: Real Device on Same Network
1. Find your computer's IP address:
   ```bash
   # macOS/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```
2. Look for something like `192.168.1.x`
3. On your phone/tablet, open browser
4. Visit `http://192.168.1.x:3000` (use your actual IP)

---

## ✅ Success Indicators

You're ready to publish when:

✅ Site loads without errors
✅ All pages are accessible
✅ Navigation works smoothly
✅ Animations play correctly
✅ Forms accept input
✅ Responsive on mobile view
✅ No console errors (check with F12)

---

## 🚀 Next Steps

Once you've verified everything works locally:

1. **Customize content** (replace placeholder text/images)
2. **Test thoroughly** (all pages, all features)
3. **Push to Git repository**
4. **Deploy to AWS Amplify**

See `DEPLOYMENT.md` for publishing instructions.

---

## 💡 Pro Tips

- **Keep terminal open** while developing
- **Check console** (F12) for any errors
- **Test in multiple browsers** (Chrome, Firefox, Safari)
- **Use incognito mode** to test without cache
- **Take screenshots** of any issues for troubleshooting

---

## 🆘 Still Having Issues?

If you're stuck:

1. **Check Node.js version:** `node --version` (must be 14+)
2. **Clear everything and start fresh:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```
3. **Check for typos** in commands
4. **Ensure you're in the right directory** (`naturemama-heritage`)
5. **Restart your computer** (sometimes helps!)

---

**Happy coding! 🌿**

Your website is ready to view locally. Enjoy exploring your new NatureMama Heritage site!
