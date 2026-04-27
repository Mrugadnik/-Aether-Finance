# PythonAnywhere Quick Deploy Guide (5 Minutes)

## Step 1: Sign Up (1 min)
1. Go to https://www.pythonanywhere.com
2. Click "Pricing & signup"
3. Choose "Beginner: Free!" account
4. Create username and password

## Step 2: Upload Files (2 min)
1. Login to PythonAnywhere
2. Go to **"Files"** tab
3. Click **"Upload a file"**
4. Select these files from your computer:
   - `server.py`
   - `requirements.txt`
   - `finance.db`
   - `index.html`
   - `login.html`
5. Create folder: Click "New directory" → type `server`
6. Go into `server/` folder and upload files from `server/` folder

## Step 3: Install Dependencies (1 min)
1. Go to **"Consoles"** tab
2. Click **"Start a new console → Bash"**
3. Type this command:
```bash
pip install flask flask-cors gunicorn --user
```
4. Wait for installation to finish

## Step 4: Configure Web App (1 min)
1. Go to **"Web"** tab
2. Click **"Add a new web app"**
3. Choose **"Flask"**
4. Select Python version **3.9**
5. In "Source code" path, enter:
   ```
   /home/YOUR_USERNAME/finacemrugadni
   ```
6. In "WSGI configuration file", replace everything with:
```python
import sys
path = '/home/YOUR_USERNAME/finacemrugadni'
if path not in sys.path:
    sys.path.append(path)

from server import app as application
```
7. Click **"Reload"** button

## Step 5: Access Your App!
- Your app URL: `https://YOUR_USERNAME.pythonanywhere.com`
- Replace YOUR_USERNAME with your actual username

## Troubleshooting

### If you see "Error running WSGI application":
1. Go back to Consoles → Bash
2. Run: `cd /home/YOUR_USERNAME/finacemrugadni && python server.py`
3. Check for errors

### If database not working:
1. Make sure `finance.db` is uploaded
2. Check file path in `server.py`

### If styles not loading:
1. Make sure all HTML/JS/CSS files are uploaded
2. Check file paths in browser console

## Done! 🎉
Your Aether Finance app is now live on the internet!
